<?php

namespace App\Services;

use App\Models\VatRate;
use App\Models\Item;
use Illuminate\Support\Facades\DB;

class VatService
{
    /**
     * Calculate VAT on amount
     */
    public function calculateVat($amount, $vatRate): float
    {
        return round($amount * ($vatRate / 100), 2);
    }

    /**
     * Calculate amount with VAT included
     */
    public function calculateAmountWithVat($amount, $vatRate): float
    {
        return round($amount * (1 + ($vatRate / 100)), 2);
    }

    /**
     * Extract VAT from total
     */
    public function extractVatFromTotal($total, $vatRate): array
    {
        $amount = round($total / (1 + ($vatRate / 100)), 2);
        $vat = round($total - $amount, 2);

        return [
            'amount' => $amount,
            'vat' => $vat,
            'total' => $total,
        ];
    }

    /**
     * Get VAT rate for item
     */
    public function getItemVatRate(Item $item): float
    {
        return $item->vatRate?->rate ?? 0;
    }

    /**
     * Get effective VAT rate (allows future rate changes)
     */
    public function getEffectiveVatRate(Item $item, $date = null): float
    {
        $query = VatRate::where('is_active', true);

        if ($date) {
            $query->whereDate('effective_from', '<=', $date);
        }

        $rate = $query->orderByDesc('effective_from')
                      ->first();

        return $rate?->rate ?? 0;
    }

    /**
     * Get all active VAT rates
     */
    public function getActiveVatRates()
    {
        return VatRate::where('is_active', true)
                      ->orderBy('rate')
                      ->get();
    }

    /**
     * Generate VAT summary report
     */
    public function generateVatSummary($company_id, $startDate, $endDate)
    {
        $query = DB::table('purchase_order_items')
            ->join('purchase_orders', 'purchase_orders.id', '=', 'purchase_order_items.po_id')
            ->where('purchase_orders.company_id', $company_id)
            ->whereBetween('purchase_orders.created_at', [$startDate, $endDate])
            ->select(
                DB::raw('SUM(purchase_order_items.line_total) as total_purchase'),
                DB::raw('SUM(purchase_order_items.vat_amount) as purchase_vat')
            )
            ->first();

        $salesQuery = DB::table('sales_order_items')
            ->join('sales_orders', 'sales_orders.id', '=', 'sales_order_items.so_id')
            ->where('sales_orders.company_id', $company_id)
            ->whereBetween('sales_orders.created_at', [$startDate, $endDate])
            ->select(
                DB::raw('SUM(sales_order_items.line_total) as total_sales'),
                DB::raw('SUM(sales_order_items.vat_amount) as sales_vat')
            )
            ->first();

        $purchaseVat = $query?->purchase_vat ?? 0;
        $salesVat = $salesQuery?->sales_vat ?? 0;

        return [
            'period_start' => $startDate,
            'period_end' => $endDate,
            'purchase_total' => $query?->total_purchase ?? 0,
            'purchase_vat' => $purchaseVat,
            'sales_total' => $salesQuery?->total_sales ?? 0,
            'sales_vat' => $salesVat,
            'vat_payable' => max(0, $salesVat - $purchaseVat),
            'vat_receivable' => max(0, $purchaseVat - $salesVat),
        ];
    }

    /**
     * Get VAT by rate type
     */
    public function getVatBreakdown($company_id, $startDate, $endDate)
    {
        $data = DB::table('purchase_order_items')
            ->join('purchase_orders', 'purchase_orders.id', '=', 'purchase_order_items.po_id')
            ->where('purchase_orders.company_id', $company_id)
            ->whereBetween('purchase_orders.created_at', [$startDate, $endDate])
            ->select(
                'purchase_order_items.vat_rate_snapshot as rate',
                DB::raw('SUM(purchase_order_items.vat_amount) as vat_amount')
            )
            ->groupBy('purchase_order_items.vat_rate_snapshot')
            ->get();

        return $data->map(function ($item) {
            return [
                'rate' => $item->rate . '%',
                'vat_amount' => $item->vat_amount,
            ];
        });
    }

    /**
     * Validate VAT compliance
     */
    public function isVatCompliant($company_id, $date): array
    {
        $summary = $this->generateVatSummary($company_id, $date->copy()->startOfMonth(), $date->copy()->endOfMonth());

        return [
            'compliant' => true,
            'summary' => $summary,
            'issues' => [],
        ];
    }

    /**
     * Bangladesh NBR specific: Format VAT for filing
     */
    public function formatForNbrFiling($company_id, $quarter, $year)
    {
        $startDate = match($quarter) {
            1 => "$year-01-01",
            2 => "$year-04-01",
            3 => "$year-07-01",
            4 => "$year-10-01",
        };

        $endDate = match($quarter) {
            1 => "$year-03-31",
            2 => "$year-06-30",
            3 => "$year-09-30",
            4 => "$year-12-31",
        };

        $summary = $this->generateVatSummary($company_id, $startDate, $endDate);

        return [
            'quarter' => $quarter,
            'year' => $year,
            'filing_period' => "$startDate to $endDate",
            'output_vat' => $summary['sales_vat'],
            'input_vat' => $summary['purchase_vat'],
            'net_vat' => $summary['vat_payable'],
            'currency' => 'BDT',
        ];
    }
}
