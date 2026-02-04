<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('supplier_invoices', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('company_id');
            $table->string('invoice_number', 100);
            $table->unsignedBigInteger('grn_id');
            $table->unsignedBigInteger('po_id');
            $table->unsignedBigInteger('supplier_id');
            $table->date('invoice_date');
            $table->char('currency_code', 3)->default('BDT');
            $table->decimal('invoice_total', 14, 2);
            $table->decimal('vat_total', 14, 2);
            $table->string('payment_status', 20)->default('PENDING');
            $table->unsignedBigInteger('approved_by')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->foreign('company_id')->references('id')->on('companies')->onDelete('cascade');
            $table->foreign('grn_id')->references('id')->on('goods_receive_notes')->onDelete('restrict');
            $table->foreign('po_id')->references('id')->on('purchase_orders')->onDelete('restrict');
            $table->foreign('supplier_id')->references('id')->on('suppliers')->onDelete('restrict');
            $table->foreign('approved_by')->references('id')->on('users')->onDelete('set null');

            $table->unique(['company_id', 'invoice_number']);
            $table->index('supplier_id');
            $table->index('invoice_date');
            $table->index('payment_status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('supplier_invoices');
    }
};
