<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('items', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('company_id');
            $table->string('sku', 100);
            $table->string('name_en', 255);
            $table->string('name_bn', 255);
            $table->text('description')->nullable();
            $table->unsignedBigInteger('category_id');
            $table->unsignedBigInteger('uom_id');
            $table->decimal('reorder_level', 12, 3)->default(0);
            $table->decimal('reorder_qty', 12, 3)->default(0);
            $table->unsignedBigInteger('vat_rate_id');
            $table->boolean('is_batch_enabled')->default(false);
            $table->boolean('is_expirable')->default(false);
            $table->string('barcode', 100)->nullable();
            $table->boolean('is_active')->default(true);
            $table->unsignedBigInteger('created_by')->nullable();
            $table->timestamps();

            $table->foreign('company_id')->references('id')->on('companies')->onDelete('cascade');
            $table->foreign('category_id')->references('id')->on('item_categories')->onDelete('restrict');
            $table->foreign('uom_id')->references('id')->on('units_of_measure')->onDelete('restrict');
            $table->foreign('vat_rate_id')->references('id')->on('vat_rates')->onDelete('restrict');
            $table->foreign('created_by')->references('id')->on('users')->onDelete('set null');

            $table->unique(['company_id', 'sku']);
            $table->index('is_active');
            $table->index('barcode');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('items');
    }
};
