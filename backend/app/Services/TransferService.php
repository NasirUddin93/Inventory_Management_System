<?php

namespace App\Services;

use App\Models\StockTransfer;
use App\Models\StockTransferItem;
use Illuminate\Support\Facades\DB;

class TransferService
{
    protected StatusService $statusService;
    protected StockService $stockService;

    public function __construct(
        StatusService $statusService,
        StockService $stockService
    ) {
        $this->statusService = $statusService;
        $this->stockService = $stockService;
    }

    /**
     * Create inter-warehouse transfer
     */
    public function createTransfer(array $data): StockTransfer
    {
        return DB::transaction(function () use ($data) {
            $transfer = StockTransfer::create($data);
            return $transfer;
        });
    }

    /**
     * Add item to transfer
     */
    public function addTransferItem(
        StockTransfer $transfer,
        $item_id,
        $batch_id,
        $quantity
    ): StockTransferItem {
        return DB::transaction(function () use ($transfer, $item_id, $batch_id, $quantity) {
            // Reserve from source warehouse
            $reserved = $this->stockService->reserveStock(
                $transfer->company_id,
                $item_id,
                $transfer->from_warehouse_id,
                $quantity,
                $batch_id
            );

            if (!$reserved) {
                throw new \Exception('Insufficient stock in source warehouse');
            }

            // Create transfer item
            $transferItem = StockTransferItem::create([
                'transfer_id' => $transfer->id,
                'item_id' => $item_id,
                'batch_id' => $batch_id,
                'quantity_transferred' => $quantity,
                'quantity_received' => 0,
            ]);

            return $transferItem;
        });
    }

    /**
     * Ship transfer
     */
    public function shipTransfer(StockTransfer $transfer): bool
    {
        return DB::transaction(function () use ($transfer) {
            // Remove from source warehouse
            foreach ($transfer->items as $item) {
                $this->stockService->updateBalance(
                    $transfer->company_id,
                    $item->item_id,
                    $transfer->from_warehouse_id,
                    -$item->quantity_transferred,
                    $item->batch_id
                );
            }

            return $this->statusService->recordStatusChange($transfer, 'shipped');
        });
    }

    /**
     * Receive transfer
     */
    public function receiveTransfer(StockTransfer $transfer, array $itemsReceived): bool
    {
        return DB::transaction(function () use ($transfer, $itemsReceived) {
            foreach ($itemsReceived as $itemId => $quantityReceived) {
                $transferItem = $transfer->items()->where('item_id', $itemId)->first();

                if (!$transferItem) {
                    throw new \Exception("Item not in transfer: $itemId");
                }

                // Update received quantity
                $transferItem->quantity_received = $quantityReceived;
                $transferItem->save();

                // Add to destination warehouse
                $this->stockService->updateBalance(
                    $transfer->company_id,
                    $itemId,
                    $transfer->to_warehouse_id,
                    $quantityReceived,
                    $transferItem->batch_id
                );
            }

            $transfer->received_at = now();
            $transfer->save();

            return $this->statusService->recordStatusChange($transfer, 'received');
        });
    }
}
