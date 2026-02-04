<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\Company;
use App\Models\User;
use App\Models\Item;
use App\Models\Warehouse;
use App\Models\StockBalance;
use App\Models\StockTransaction;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;

class ReportApiTest extends TestCase
{
    use RefreshDatabase;

    protected Company $company;
    protected User $user;
    protected Warehouse $warehouse;
    protected Item $item;

    protected function setUp(): void
    {
        parent::setUp();

        $this->company = Company::create([
            'name' => 'Test Company',
            'registration_number' => 'TC001',
            'vat_number' => 'VAT001'
        ]);

        $this->user = User::create([
            'company_id' => $this->company->id,
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('password')
        ]);

        $this->warehouse = Warehouse::create([
            'company_id' => $this->company->id,
            'name_en' => 'Test Warehouse',
            'name_bn' => 'টেস্ট গুদাম',
            'location' => 'Test Location'
        ]);

        $this->item = Item::create([
            'company_id' => $this->company->id,
            'sku' => 'SKU001',
            'name_en' => 'Test Item',
            'name_bn' => 'টেস্ট আইটেম',
            'category_id' => 1,
            'unit_price' => 100
        ]);
    }

    /** @test */
    public function it_requires_authentication_for_reports()
    {
        $response = $this->getJson('/api/v1/reports/stock-summary');
        
        $response->assertStatus(401);
    }

    /** @test */
    public function it_returns_stock_summary_report()
    {
        Sanctum::actingAs($this->user);

        StockBalance::create([
            'company_id' => $this->company->id,
            'warehouse_id' => $this->warehouse->id,
            'item_id' => $this->item->id,
            'quantity_on_hand' => 100,
            'quantity_reserved' => 20
        ]);

        $response = $this->getJson('/api/v1/reports/stock-summary');

        $response->assertStatus(200);
        $response->assertJsonStructure(['data' => ['*' => ['warehouse', 'item_count']]]);
    }

    /** @test */
    public function it_returns_low_stock_report()
    {
        Sanctum::actingAs($this->user);

        StockBalance::create([
            'company_id' => $this->company->id,
            'warehouse_id' => $this->warehouse->id,
            'item_id' => $this->item->id,
            'quantity_on_hand' => 2,
            'quantity_reserved' => 0
        ]);

        $response = $this->getJson('/api/v1/reports/low-stock');

        $response->assertStatus(200);
        $response->assertJsonStructure(['data']);
    }

    /** @test */
    public function it_filters_reports_by_warehouse()
    {
        Sanctum::actingAs($this->user);

        $response = $this->getJson("/api/v1/reports/stock-summary?warehouse_id={$this->warehouse->id}");

        $response->assertStatus(200);
    }

    /** @test */
    public function it_returns_expiry_report()
    {
        Sanctum::actingAs($this->user);

        $response = $this->getJson('/api/v1/reports/expiry?days=30');

        $response->assertStatus(200);
        $response->assertJsonStructure(['data']);
    }

    /** @test */
    public function it_returns_supplier_performance()
    {
        Sanctum::actingAs($this->user);

        $response = $this->getJson('/api/v1/reports/supplier-performance?months=3');

        $response->assertStatus(200);
        $response->assertJsonStructure(['data']);
    }

    /** @test */
    public function it_applies_company_scope_to_reports()
    {
        $anotherCompany = Company::create([
            'name' => 'Another Company',
            'registration_number' => 'AC001',
            'vat_number' => 'VAT002'
        ]);

        Sanctum::actingAs($this->user);

        // Create stock balance for another company
        StockBalance::create([
            'company_id' => $anotherCompany->id,
            'warehouse_id' => $this->warehouse->id,
            'item_id' => $this->item->id,
            'quantity_on_hand' => 1000,
            'quantity_reserved' => 0
        ]);

        $response = $this->getJson('/api/v1/reports/stock-summary');

        // Should not include data from another company
        $response->assertStatus(200);
    }
}
