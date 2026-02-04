<?php

namespace App\Services;

use App\Models\SalesOrder;
use App\Models\SalesOrderItem;
use App\Models\DeliveryNote;
use App\Models\DeliveryNoteItem;
use App\Models\Item;
use App\Models\VatRate;
use Illuminate\Support\Facades\DB;

class SalesService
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
     * Create sales order
     */
    public function createSalesOrder(array $data): SalesOrder
    {
        return DB::transaction(function () use ($data) {
            $so = SalesOrder::create($data);
            return $so;
        });
    }

    /**
     * Add line item to SO
     */
    public function addSoLineItem(
        SalesOrder $so,
        $item_id,
        $quantity,
        $unitPrice,
        $vatRate
    ): SalesOrderItem {
        $lineData = $this->pricingService->calculateLineTotal($quantity, $unitPrice, $vatRate);
        $vatRateId = VatRate::where('rate', $vatRate)->value('id');

        if (!$vatRateId) {
            $vatRateId = Item::whereKey($item_id)->value('vat_rate_id');
        }

        if (!$vatRateId) {
            throw new \InvalidArgumentException('VAT rate not found for item.');
        }

        $item = SalesOrderItem::create([
            'so_id' => $so->id,
            'item_id' => $item_id,
            'quantity_ordered' => $quantity,
            'unit_price' => $unitPrice,
            'vat_rate_id' => $vatRateId,
            'vat_rate_snapshot' => $vatRate,
            'vat_amount' => $lineData['vat_amount'],
            'line_total' => $lineData['total'],
        ]);

        // Reserve stock
        $this->stockService->reserveStock(
            $so->company_id,
            $item_id,
            $so->warehouse_id,
            $quantity
        );

        return $item;
    }

    /**
     * Confirm sales order
     */
    public function confirmSalesOrder(SalesOrder $so): bool
    {
        return $this->statusService->recordStatusChange($so, 'confirmed');
    }

    /**
     * Create delivery note from SO
     */
    public function createDeliveryNoteFromSo(SalesOrder $so, array $data): DeliveryNote
    {
        return DB::transaction(function () use ($so, $data) {
            $dn = DeliveryNote::create(array_merge($data, [
                'company_id' => $so->company_id,
                'so_id' => $so->id,
                'warehouse_id' => $so->warehouse_id,
                'status' => 'draft',
            ]));

            return $dn;
        });
    }

    /**
     * Pack delivery note item
     */
    public function packDeliveryNoteItem(
        DeliveryNote $dn,
        $soItemId,
        $itemId,
        $batchId,
        $quantity
    ): DeliveryNoteItem {
        return DB::transaction(function () use ($dn, $soItemId, $itemId, $batchId, $quantity) {
            $fifoCost = $this->stockService->getFifoCost(
                $dn->company_id,
                $itemId,
                $dn->warehouse_id,
                $quantity
            );

            $unitCost = $quantity > 0 ? round($fifoCost / $quantity, 2) : 0;

            $dnItem = DeliveryNoteItem::create([
                'dn_id' => $dn->id,
                'so_item_id' => $soItemId,
                'item_id' => $itemId,
                'batch_id' => $batchId,
                'quantity_delivered' => $quantity,
                'unit_cost' => $unitCost,
            ]);

            // Reduce stock
            $this->stockService->updateBalance(
                $dn->company_id,
                $itemId,
                $dn->warehouse_id,
                -$quantity,
                $batchId
            );

            return $dnItem;
        });
    }

    /**
     * Get sales order total
     */
    public function getSoTotal(SalesOrder $so): float
    {
        return $so->items()->sum(DB::raw('line_total'));
    }
}
