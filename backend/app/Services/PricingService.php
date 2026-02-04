<?php

namespace App\Services;

use App\Models\Item;
use App\Models\VatRate;
use Illuminate\Support\Facades\DB;

class PricingService
{
    /**
     * Calculate line total including VAT
     */
    public function calculateLineTotal(
        $quantity,
        $unitPrice,
        $vatRate
    ): array {
        $subtotal = $quantity * $unitPrice;
        $vatAmount = $subtotal * ($vatRate / 100);
        $total = $subtotal + $vatAmount;

        return [
            'subtotal' => round($subtotal, 2),
            'vat_amount' => round($vatAmount, 2),
            'total' => round($total, 2),
        ];
    }

    /**
     * Get effective VAT rate for item at given date
     */
    public function getEffectiveVatRate(Item $item, $asOfDate = null): VatRate
    {
        return $item->vatRate ?? VatRate::where('rate', 0)->first();
    }

    /**
     * Calculate weighted average cost
     */
    public function calculateWeightedAverageCost(
        $currentQuantity,
        $currentCost,
        $newQuantity,
        $newCost
    ): float {
        $totalQuantity = $currentQuantity + $newQuantity;
        if ($totalQuantity == 0) {
            return 0;
        }

        return (($currentQuantity * $currentCost) + ($newQuantity * $newCost)) / $totalQuantity;
    }

    /**
     * Apply discount to price
     */
    public function applyDiscount($price, $discountPercent): float
    {
        return round($price * (1 - ($discountPercent / 100)), 2);
    }

    /**
     * Round to 2 decimal places (financial precision)
     */
    public function round($amount): float
    {
        return round($amount, 2);
    }
}
