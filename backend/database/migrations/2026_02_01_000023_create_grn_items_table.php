<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('grn_items', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('grn_id');
            $table->unsignedBigInteger('po_item_id')->nullable();
            $table->unsignedBigInteger('item_id');
            $table->unsignedBigInteger('batch_id')->nullable();
            $table->decimal('quantity_received', 12, 3);
            $table->decimal('unit_cost', 12, 2);
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->foreign('grn_id')->references('id')->on('goods_receive_notes')->onDelete('cascade');
            $table->foreign('po_item_id')->references('id')->on('purchase_order_items')->onDelete('set null');
            $table->foreign('item_id')->references('id')->on('items')->onDelete('restrict');
            $table->foreign('batch_id')->references('id')->on('batches')->onDelete('set null');

            $table->index('grn_id');
            $table->index('po_item_id');
            $table->index('item_id');
            $table->index('batch_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('grn_items');
    }
};
