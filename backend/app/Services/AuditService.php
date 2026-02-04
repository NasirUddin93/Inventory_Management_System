<?php

namespace App\Services;

use App\Models\StockAdjustment;
use App\Models\StockAdjustmentItem;
use App\Models\AuditLog;
use Illuminate\Support\Facades\DB;

class AuditService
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
     * Create stock adjustment
     */
    public function createAdjustment(array $data): StockAdjustment
    {
        return DB::transaction(function () use ($data) {
            $adjustment = StockAdjustment::create($data);
            return $adjustment;
        });
    }

    /**
     * Add item to stock adjustment
     */
    public function addAdjustmentItem(
        StockAdjustment $adjustment,
        $item_id,
        $batch_id,
        $quantity_after
    ): StockAdjustmentItem {
        return DB::transaction(function () use ($adjustment, $item_id, $batch_id, $quantity_after) {
            // Get current quantity
            $balance = $this->stockService->updateBalance(
                $adjustment->company_id,
                $item_id,
                $adjustment->warehouse_id,
                0,
                $batch_id
            );

            $quantity_before = $balance->quantity_on_hand;
            $variance = $quantity_after - $quantity_before;

            // Create adjustment item
            $adjItem = StockAdjustmentItem::create([
                'adjustment_id' => $adjustment->id,
                'item_id' => $item_id,
                'batch_id' => $batch_id,
                'quantity_before' => $quantity_before,
                'quantity_after' => $quantity_after,
                'variance' => $variance,
            ]);

            return $adjItem;
        });
    }

    /**
     * Approve adjustment and apply changes
     */
    public function approveAdjustment(StockAdjustment $adjustment, $approvedBy): bool
    {
        return DB::transaction(function () use ($adjustment, $approvedBy) {
            // Apply all adjustments
            foreach ($adjustment->items as $item) {
                $this->stockService->updateBalance(
                    $adjustment->company_id,
                    $item->item_id,
                    $adjustment->warehouse_id,
                    $item->variance,
                    $item->batch_id
                );

                // Log the change
                $this->logChange(
                    $adjustment->company_id,
                    $approvedBy,
                    'stock_adjustment',
                    'approve',
                    'StockAdjustmentItem',
                    $item->id,
                    ['quantity' => $item->quantity_before],
                    ['quantity' => $item->quantity_after]
                );
            }

            $adjustment->approved_by = $approvedBy;
            $adjustment->approved_at = now();
            $adjustment->save();

            return $this->statusService->recordStatusChange($adjustment, 'approved');
        });
    }

    /**
     * Log entity change for audit trail
     */
    public function logChange(
        $company_id,
        $user_id,
        $module,
        $action,
        $entity_type,
        $entity_id,
        ?array $oldValues = null,
        ?array $newValues = null,
        ?string $ipAddress = null,
        ?string $userAgent = null
    ): AuditLog {
        return AuditLog::create([
            'company_id' => $company_id,
            'user_id' => $user_id,
            'module' => $module,
            'action' => $action,
            'entity_type' => $entity_type,
            'entity_id' => $entity_id,
            'old_values' => $oldValues,
            'new_values' => $newValues,
            'ip_address' => $ipAddress ?? request()->ip(),
            'user_agent' => $userAgent ?? request()->header('User-Agent'),
        ]);
    }

    /**
     * Get audit history for entity
     */
    public function getEntityHistory($entity_type, $entity_id, $company_id): \Illuminate\Database\Eloquent\Collection
    {
        return AuditLog::where('company_id', $company_id)
                        ->where('entity_type', $entity_type)
                        ->where('entity_id', $entity_id)
                        ->orderByDesc('created_at')
                        ->get();
    }

    /**
     * Get audit log for module
     */
    public function getModuleHistory($company_id, $module, $limit = 100): \Illuminate\Database\Eloquent\Collection
    {
        return AuditLog::where('company_id', $company_id)
                        ->where('module', $module)
                        ->orderByDesc('created_at')
                        ->limit($limit)
                        ->get();
    }
}
