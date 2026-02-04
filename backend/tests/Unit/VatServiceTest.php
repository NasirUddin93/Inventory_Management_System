<?php

namespace Tests\Unit;

use App\Models\Company;
use App\Models\Item;
use App\Models\ItemCategory;
use App\Models\UnitOfMeasure;
use App\Models\VatRate;
use App\Services\VatService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class VatServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_calculate_vat(): void
    {
        $service = new VatService();

        $this->assertSame(15.00, $service->calculateVat(100, 15));
    }

    public function test_calculate_amount_with_vat(): void
    {
        $service = new VatService();

        $this->assertSame(115.00, $service->calculateAmountWithVat(100, 15));
    }

    public function test_extract_vat_from_total(): void
    {
        $service = new VatService();
        $result = $service->extractVatFromTotal(115, 15);

        $this->assertSame(100.00, $result['amount']);
        $this->assertSame(15.00, $result['vat']);
        $this->assertEquals(115.00, $result['total']);
    }

    public function test_get_active_vat_rates_returns_only_active_sorted(): void
    {
        $service = new VatService();

        VatRate::create(['rate' => 15, 'rate_name' => 'Standard', 'is_active' => true]);
        VatRate::create(['rate' => 5, 'rate_name' => 'Reduced', 'is_active' => true]);
        VatRate::create(['rate' => 7.5, 'rate_name' => 'Inactive', 'is_active' => false]);

        $rates = $service->getActiveVatRates();

        $this->assertCount(2, $rates);
        $this->assertSame('5.00', (string) $rates->first()->rate);
        $this->assertSame('15.00', (string) $rates->last()->rate);
    }

    public function test_get_item_vat_rate(): void
    {
        $company = Company::create([
            'code' => 'C001',
            'name' => 'Test Company',
        ]);

        $category = ItemCategory::create([
            'company_id' => $company->id,
            'name_en' => 'Category',
            'name_bn' => 'বিভাগ',
            'is_active' => true,
        ]);

        $uom = UnitOfMeasure::create([
            'code' => 'PCS',
            'name_en' => 'Pieces',
            'name_bn' => 'পিস',
            'is_active' => true,
        ]);

        $vatRate = VatRate::create([
            'rate' => 15,
            'rate_name' => 'Standard',
            'is_active' => true,
        ]);

        $item = Item::create([
            'company_id' => $company->id,
            'sku' => 'SKU-001',
            'name_en' => 'Test Item',
            'name_bn' => 'টেস্ট আইটেম',
            'category_id' => $category->id,
            'uom_id' => $uom->id,
            'vat_rate_id' => $vatRate->id,
            'reorder_level' => 0,
            'reorder_qty' => 0,
            'is_batch_enabled' => false,
            'is_expirable' => false,
            'is_active' => true,
        ]);

        $service = new VatService();

        $this->assertSame(15.0, $service->getItemVatRate($item));
    }
}
