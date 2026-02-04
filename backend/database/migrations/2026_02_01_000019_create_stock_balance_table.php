<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('stock_balance', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('company_id');
            $table->unsignedBigInteger('item_id');
            $table->unsignedBigInteger('warehouse_id');
            $table->unsignedBigInteger('batch_id')->nullable();
            $table->unsignedBigInteger('batch_key')->storedAs('IFNULL(batch_id, 0)');
            $table->decimal('quantity_on_hand', 12, 3)->default(0);
            $table->decimal('quantity_reserved', 12, 3)->default(0);
            $table->decimal('quantity_available', 12, 3)->storedAs('quantity_on_hand - quantity_reserved');
            $table->timestamp('last_updated')->useCurrent()->useCurrentOnUpdate();

            $table->foreign('company_id')->references('id')->on('companies')->onDelete('cascade');
            $table->foreign('item_id')->references('id')->on('items')->onDelete('cascade');
            $table->foreign('warehouse_id')->references('id')->on('warehouses')->onDelete('cascade');
            $table->foreign('batch_id')->references('id')->on('batches')->onDelete('cascade');

            $table->unique(['company_id', 'item_id', 'warehouse_id', 'batch_key']);
            $table->index('company_id');
            $table->index('item_id');
            $table->index('warehouse_id');
            $table->index('batch_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stock_balance');
    }
};
