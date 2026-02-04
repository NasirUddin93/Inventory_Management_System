<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        if (DB::getDriverName() !== 'mysql') {
            return;
        }

        DB::statement('
            CREATE TRIGGER trg_prevent_stock_transaction_update
            BEFORE UPDATE ON stock_transactions
            FOR EACH ROW
            BEGIN
                SIGNAL SQLSTATE "45000"
                SET MESSAGE_TEXT = "Stock transactions are immutable and cannot be modified";
            END
        ');
    }

    public function down(): void
    {
        if (DB::getDriverName() !== 'mysql') {
            return;
        }

        DB::statement('DROP TRIGGER IF EXISTS trg_prevent_stock_transaction_update');
    }
};
