<?php

namespace App\Services;

use App\Models\StockBalance;
use App\Models\StockTransaction;
use App\Models\Item;
use App\Models\Batch;
use App\Models\Warehouse;
use Illuminate\Support\Facades\DB;

class StockService
{
    /**
     * Record stock transaction (immutable)
     */
    public function recordTransaction(array $data): StockTransaction
    {
        return StockTransaction::create($data);
    }

    /**
     * Get available stock for item/batch/warehouse
     */
    public function getAvailableStock(
        $company_id,
        $item_id,
        $warehouse_id,
        ?int $batch_id = null
    ): float {
        $query = StockBalance::where('company_id', $company_id)
                              ->where('item_id', $item_id)
                              ->where('warehouse_id', $warehouse_id);

        if ($batch_id) {
            $query->where('batch_id', $batch_id);
        }

        return $query->sum(DB::raw('quantity_on_hand - quantity_reserved')) ?? 0;
    }

    /**
     * Reserve stock (for orders/transfers)
     */
    public function reserveStock(
        $company_id,
        $item_id,
        $warehouse_id,
        $quantity,
        ?int $batch_id = null
    ): bool {
        $available = $this->getAvailableStock($company_id, $item_id, $warehouse_id, $batch_id);

        if ($available < $quantity) {
            return false; // Insufficient stock
        }

        $balance = StockBalance::where('company_id', $company_id)
                                ->where('item_id', $item_id)
                                ->where('warehouse_id', $warehouse_id);

        if ($batch_id) {
            $balance->where('batch_id', $batch_id);
        }

        $balance->increment('quantity_reserved', $quantity);
        return true;
    }

    /**
     * Update stock balance
     */
    public function updateBalance(
        $company_id,
        $item_id,
        $warehouse_id,
        $quantityDelta,
        ?int $batch_id = null
    ): StockBalance {
        $balance = StockBalance::firstOrCreate(
            [
                'company_id' => $company_id,
                'item_id' => $item_id,
                'warehouse_id' => $warehouse_id,
                'batch_id' => $batch_id,
            ],
            [
                'quantity_on_hand' => 0,
                'quantity_reserved' => 0,
            ]
        );

        $balance->quantity_on_hand += $quantityDelta;
        $balance->save();

        return $balance;
    }

    /**
     * Get FIFO cost for stock
     */
    public function getFifoCost($company_id, $item_id, $warehouse_id, $quantity): float
    {
        $transactions = StockTransaction::where('company_id', $company_id)
                                        ->where('item_id', $item_id)
                                        ->where('warehouse_id', $warehouse_id)
                                        ->where('quantity', '>', 0)
                                        ->orderBy('transaction_date')
                                        ->get();

        $cost = 0;
        $remaining = $quantity;

        foreach ($transactions as $transaction) {
            if ($remaining <= 0) {
                break;
            }

            $consumed = min($remaining, $transaction->quantity);
            $cost += $consumed * $transaction->unit_cost;
            $remaining -= $consumed;
        }

        return round($cost, 2);
    }

    /**
     * Check for expired stock
     */
    public function getExpiredBatches($company_id, $warehouse_id): \Illuminate\Database\Eloquent\Collection
    {
        return Batch::where('company_id', $company_id)
                    ->whereDate('expiry_date', '<=', now())
                    ->with(['stockBalances' => function ($q) use ($warehouse_id) {
                        $q->where('warehouse_id', $warehouse_id)
                          ->where('quantity_on_hand', '>', 0);
                    }])
                    ->get();
    }
}
