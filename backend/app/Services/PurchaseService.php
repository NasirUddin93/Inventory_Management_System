<?php

namespace App\Services;

use App\Models\PurchaseOrder;
use App\Models\PurchaseOrderItem;
use App\Models\GoodsReceiveNote;
use App\Models\GrnItem;
use App\Models\Item;
use App\Models\VatRate;
use Illuminate\Support\Facades\DB;

class PurchaseService
{
    protected StatusService $statusService;
    protected PricingService $pricingService;
    protected StockService $stockService;

    public function __construct(
        StatusService $statusService,
        PricingService $pricingService,
        StockService $stockService
    ) {
        $this->statusService = $statusService;
        $this->pricingService = $pricingService;
        $this->stockService = $stockService;
    }

    /**
     * Create purchase order
     */
    public function createPurchaseOrder(array $data): PurchaseOrder
    {
        return DB::transaction(function () use ($data) {
            $po = PurchaseOrder::create($data);
            return $po;
        });
    }

    /**
     * Add line item to PO
     */
    public function addPoLineItem(
        PurchaseOrder $po,
        $item_id,
        $quantity,
        $unitPrice,
        $vatRate
    ): PurchaseOrderItem {
        $lineData = $this->pricingService->calculateLineTotal($quantity, $unitPrice, $vatRate);
        $vatRateId = VatRate::where('rate', $vatRate)->value('id');

        if (!$vatRateId) {
            $vatRateId = Item::whereKey($item_id)->value('vat_rate_id');
        }

        if (!$vatRateId) {
            throw new \InvalidArgumentException('VAT rate not found for item.');
        }

        return PurchaseOrderItem::create([
            'po_id' => $po->id,
            'item_id' => $item_id,
            'quantity_ordered' => $quantity,
            'unit_price' => $unitPrice,
            'vat_rate_id' => $vatRateId,
            'vat_rate_snapshot' => $vatRate,
            'vat_amount' => $lineData['vat_amount'],
            'line_total' => $lineData['total'],
        ]);
    }

    /**
     * Approve purchase order
     */
    public function approvePurchaseOrder(PurchaseOrder $po): bool
    {
        if (!$this->statusService->isValidTransition('purchase_order', $po->status, 'approved')) {
            return false;
        }

        return $this->statusService->recordStatusChange($po, 'approved');
    }

    /**
     * Create GRN from PO
     */
    public function createGrnFromPo(PurchaseOrder $po, array $data): GoodsReceiveNote
    {
        return DB::transaction(function () use ($po, $data) {
            $grn = GoodsReceiveNote::create(array_merge($data, [
                'company_id' => $po->company_id,
                'po_id' => $po->id,
                'warehouse_id' => $po->warehouse_id,
                'supplier_id' => $po->supplier_id,
                'status' => 'draft',
            ]));

            return $grn;
        });
    }

    /**
     * Receive GRN items
     */
    public function receiveGrnItem(
        GoodsReceiveNote $grn,
        $poItemId,
        $itemId,
        $batchId,
        $quantityReceived,
        $unitCost
    ): GrnItem {
        return DB::transaction(function () use ($grn, $poItemId, $itemId, $batchId, $quantityReceived, $unitCost) {
            $grnItem = GrnItem::create([
                'grn_id' => $grn->id,
                'po_item_id' => $poItemId,
                'item_id' => $itemId,
                'batch_id' => $batchId,
                'quantity_received' => $quantityReceived,
                'unit_cost' => $unitCost,
            ]);

            // Update stock
            $this->stockService->updateBalance(
                $grn->company_id,
                $itemId,
                $grn->warehouse_id,
                $quantityReceived,
                $batchId
            );

            return $grnItem;
        });
    }

    /**
     * Approve GRN
     */
    public function approveGrn(GoodsReceiveNote $grn): bool
    {
        if (!$this->statusService->isValidTransition('goods_receive_note', $grn->status, 'approved')) {
            return false;
        }

        return $this->statusService->recordStatusChange($grn, 'approved');
    }

    /**
     * Get purchase order total
     */
    public function getPoTotal(PurchaseOrder $po): float
    {
        return $po->items()->sum(DB::raw('line_total'));
    }
}
