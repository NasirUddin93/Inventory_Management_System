<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('purchase_returns', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('company_id');
            $table->string('return_number', 100);
            $table->unsignedBigInteger('grn_id');
            $table->date('return_date');
            $table->string('reason_code', 50)->nullable();
            $table->text('notes')->nullable();
            $table->unsignedBigInteger('created_by')->nullable();
            $table->timestamps();

            $table->foreign('company_id')->references('id')->on('companies')->onDelete('cascade');
            $table->foreign('grn_id')->references('id')->on('goods_receive_notes')->onDelete('restrict');
            $table->foreign('created_by')->references('id')->on('users')->onDelete('set null');

            $table->unique(['company_id', 'return_number']);
            $table->index('grn_id');
            $table->index('return_date');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('purchase_returns');
    }
};
