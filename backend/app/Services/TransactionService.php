<?php

namespace App\Services;

use App\Models\StockTransaction;
use App\Models\PurchaseOrder;
use App\Models\SalesOrder;
use App\Models\StockTransfer;
use Illuminate\Support\Facades\DB;

class TransactionService
{
    protected StockService $stockService;

    public function __construct(StockService $stockService)
    {
        $this->stockService = $stockService;
    }

    /**
     * Record purchase transaction
     */
    public function recordPurchaseTransaction(
        $company_id,
        $item_id,
        $warehouse_id,
        $quantity,
        $unit_cost,
        $batch_id,
        ?string $reference = null,
        ?string $notes = null
    ): StockTransaction {
        return StockTransaction::create([
            'company_id' => $company_id,
            'item_id' => $item_id,
            'warehouse_id' => $warehouse_id,
            'batch_id' => $batch_id,
            'transaction_type_id' => $this->getTransactionTypeId('PURCHASE'),
            'quantity' => $quantity,
            'unit_cost' => $unit_cost,
            'reference_type' => 'PurchaseOrder',
            'reference_id' => $reference,
            'transaction_date' => now(),
            'user_id' => auth()->id(),
            'notes' => $notes,
        ]);
    }

    /**
     * Record sales transaction
     */
    public function recordSalesTransaction(
        $company_id,
        $item_id,
        $warehouse_id,
        $quantity,
        $unit_price,
        $batch_id,
        ?string $reference = null,
        ?string $notes = null
    ): StockTransaction {
        return StockTransaction::create([
            'company_id' => $company_id,
            'item_id' => $item_id,
            'warehouse_id' => $warehouse_id,
            'batch_id' => $batch_id,
            'transaction_type_id' => $this->getTransactionTypeId('SALES'),
            'quantity' => -$quantity, // Negative for outgoing
            'unit_cost' => $unit_price,
            'reference_type' => 'SalesOrder',
            'reference_id' => $reference,
            'transaction_date' => now(),
            'user_id' => auth()->id(),
            'notes' => $notes,
        ]);
    }

    /**
     * Record transfer transaction
     */
    public function recordTransferTransaction(
        $company_id,
        $item_id,
        $from_warehouse_id,
        $to_warehouse_id,
        $quantity,
        $unit_cost,
        $batch_id,
        ?string $reference = null
    ): array {
        // Outgoing from source
        $outgoing = StockTransaction::create([
            'company_id' => $company_id,
            'item_id' => $item_id,
            'warehouse_id' => $from_warehouse_id,
            'batch_id' => $batch_id,
            'transaction_type_id' => $this->getTransactionTypeId('TRANSFER_OUT'),
            'quantity' => -$quantity,
            'unit_cost' => $unit_cost,
            'reference_type' => 'StockTransfer',
            'reference_id' => $reference,
            'transaction_date' => now(),
            'user_id' => auth()->id(),
        ]);

        // Incoming to destination
        $incoming = StockTransaction::create([
            'company_id' => $company_id,
            'item_id' => $item_id,
            'warehouse_id' => $to_warehouse_id,
            'batch_id' => $batch_id,
            'transaction_type_id' => $this->getTransactionTypeId('TRANSFER_IN'),
            'quantity' => $quantity,
            'unit_cost' => $unit_cost,
            'reference_type' => 'StockTransfer',
            'reference_id' => $reference,
            'transaction_date' => now(),
            'user_id' => auth()->id(),
        ]);

        return ['outgoing' => $outgoing, 'incoming' => $incoming];
    }

    /**
     * Record adjustment transaction
     */
    public function recordAdjustmentTransaction(
        $company_id,
        $item_id,
        $warehouse_id,
        $variance,
        $batch_id,
        ?string $reason = null,
        ?string $reference = null
    ): StockTransaction {
        return StockTransaction::create([
            'company_id' => $company_id,
            'item_id' => $item_id,
            'warehouse_id' => $warehouse_id,
            'batch_id' => $batch_id,
            'transaction_type_id' => $this->getTransactionTypeId('ADJUSTMENT'),
            'quantity' => $variance,
            'reference_type' => 'StockAdjustment',
            'reference_id' => $reference,
            'transaction_date' => now(),
            'user_id' => auth()->id(),
            'notes' => $reason,
        ]);
    }

    /**
     * Get transaction history for item
     */
    public function getTransactionHistory($company_id, $item_id, $warehouse_id = null, $limit = 100)
    {
        $query = StockTransaction::where('company_id', $company_id)
                                  ->where('item_id', $item_id);

        if ($warehouse_id) {
            $query->where('warehouse_id', $warehouse_id);
        }

        return $query->orderByDesc('transaction_date')
                     ->limit($limit)
                     ->get();
    }

    /**
     * Get batch transaction history
     */
    public function getBatchTransactionHistory($batch_id, $limit = 100)
    {
        return StockTransaction::where('batch_id', $batch_id)
                                ->orderByDesc('transaction_date')
                                ->limit($limit)
                                ->get();
    }

    /**
     * Calculate running balance
     */
    public function getRunningBalance($company_id, $item_id, $warehouse_id, $batch_id)
    {
        $transactions = StockTransaction::where('company_id', $company_id)
                                        ->where('item_id', $item_id)
                                        ->where('warehouse_id', $warehouse_id)
                                        ->where('batch_id', $batch_id)
                                        ->orderBy('transaction_date')
                                        ->get();

        $balance = 0;
        $result = [];

        foreach ($transactions as $transaction) {
            $balance += $transaction->quantity;
            $result[] = [
                'transaction_id' => $transaction->id,
                'date' => $transaction->transaction_date,
                'type' => $transaction->type,
                'quantity' => $transaction->quantity,
                'running_balance' => $balance,
            ];
        }

        return $result;
    }

    /**
     * Helper: Get transaction type ID
     */
    private function getTransactionTypeId(string $code): int
    {
        $type = DB::table('transaction_types')->where('code', $code)->first();
        return $type?->id ?? 1;
    }
}
