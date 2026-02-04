<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('purchase_order_items', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('po_id');
            $table->unsignedBigInteger('item_id');
            $table->string('batch_number', 100)->nullable();
            $table->date('mfg_date')->nullable();
            $table->date('exp_date')->nullable();
            $table->decimal('quantity_ordered', 12, 3);
            $table->decimal('unit_price', 12, 2);
            $table->unsignedBigInteger('vat_rate_id');
            $table->decimal('vat_rate_snapshot', 5, 2);
            $table->decimal('vat_amount', 14, 2);
            $table->decimal('line_total', 14, 2);
            $table->decimal('quantity_received', 12, 3)->default(0);
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->foreign('po_id')->references('id')->on('purchase_orders')->onDelete('cascade');
            $table->foreign('item_id')->references('id')->on('items')->onDelete('restrict');
            $table->foreign('vat_rate_id')->references('id')->on('vat_rates')->onDelete('restrict');

            $table->index('po_id');
            $table->index('item_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('purchase_order_items');
    }
};
