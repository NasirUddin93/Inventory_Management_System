<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('status_types', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('module', 50);
            $table->string('status_code', 20);
            $table->string('display_name', 100);

            $table->unique(['module', 'status_code']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('status_types');
    }
};
