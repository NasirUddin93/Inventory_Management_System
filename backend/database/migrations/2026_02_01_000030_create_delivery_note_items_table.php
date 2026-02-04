<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('delivery_note_items', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('dn_id');
            $table->unsignedBigInteger('so_item_id');
            $table->unsignedBigInteger('item_id');
            $table->unsignedBigInteger('batch_id')->nullable();
            $table->decimal('quantity_delivered', 12, 3);
            $table->decimal('unit_cost', 12, 2);
            $table->timestamps();

            $table->foreign('dn_id')->references('id')->on('delivery_notes')->onDelete('cascade');
            $table->foreign('so_item_id')->references('id')->on('sales_order_items')->onDelete('restrict');
            $table->foreign('item_id')->references('id')->on('items')->onDelete('restrict');
            $table->foreign('batch_id')->references('id')->on('batches')->onDelete('set null');

            $table->index('dn_id');
            $table->index('so_item_id');
            $table->index('item_id');
            $table->index('batch_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('delivery_note_items');
    }
};
