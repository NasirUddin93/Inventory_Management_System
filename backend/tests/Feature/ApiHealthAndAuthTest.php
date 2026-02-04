<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiHealthAndAuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_health_endpoint_returns_ok(): void
    {
        $response = $this->getJson('/api/v1/health');

        $response->assertStatus(200)
            ->assertJson(['status' => 'ok']);
    }

    public function test_reports_endpoint_requires_authentication(): void
    {
        $response = $this->getJson('/api/v1/reports/stock-summary');

        $response->assertStatus(401);
    }
}
