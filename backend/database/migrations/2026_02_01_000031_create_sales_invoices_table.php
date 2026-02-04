<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sales_invoices', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('company_id');
            $table->string('si_number', 100);
            $table->unsignedBigInteger('dn_id');
            $table->unsignedBigInteger('so_id');
            $table->unsignedBigInteger('warehouse_id');
            $table->string('warehouse_code_snapshot', 50);
            $table->string('warehouse_name_snapshot', 255);
            $table->unsignedBigInteger('customer_id')->nullable();
            $table->string('customer_name', 255);
            $table->date('invoice_date');
            $table->char('currency_code', 3)->default('BDT');
            $table->decimal('subtotal', 14, 2);
            $table->decimal('vat_total', 14, 2);
            $table->decimal('invoice_total', 14, 2);
            $table->string('payment_status', 20)->default('UNPAID');
            $table->unsignedBigInteger('approved_by')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->foreign('company_id')->references('id')->on('companies')->onDelete('cascade');
            $table->foreign('dn_id')->references('id')->on('delivery_notes')->onDelete('restrict');
            $table->foreign('so_id')->references('id')->on('sales_orders')->onDelete('restrict');
            $table->foreign('warehouse_id')->references('id')->on('warehouses')->onDelete('restrict');
            $table->foreign('customer_id')->references('id')->on('customers')->onDelete('set null');
            $table->foreign('approved_by')->references('id')->on('users')->onDelete('set null');

            $table->unique(['company_id', 'si_number']);
            $table->index('customer_id');
            $table->index('invoice_date');
            $table->index('payment_status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sales_invoices');
    }
};
