<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('purchase_orders', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignUuid('company_id')->constrained()->restrictOnDelete();
            $table->foreignUuid('supplier_id')->constrained()->restrictOnDelete();
            $table->string('number');
            $table->date('ordered_on');
            $table->date('expected_on')->nullable();
            $table->json('snapshot');
            $table->uuid('idempotency_key');
            $table->string('request_hash', 64);
            $table->timestamps();
            $table->unique(['company_id', 'number']);
            $table->unique(['company_id', 'idempotency_key']);
        });
        Schema::table('purchases', function (Blueprint $table): void {
            $table->foreignUuid('purchase_order_id')->nullable()->unique()->constrained()->restrictOnDelete();
            $table->bigInteger('adjustment_cents')->default(0);
        });
        Schema::create('purchase_adjustments', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignUuid('company_id')->constrained()->restrictOnDelete();
            $table->foreignUuid('purchase_id')->constrained()->restrictOnDelete();
            $table->string('kind', 6);
            $table->string('reference', 120);
            $table->string('reference_key', 120);
            $table->string('reason', 250);
            $table->date('adjusted_on');
            $table->unsignedBigInteger('amount_cents');
            $table->uuid('idempotency_key');
            $table->string('request_hash', 64);
            $table->timestamps();
            $table->unique(['company_id', 'idempotency_key']);
            $table->unique(['purchase_id', 'reference_key']);
        });
        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE purchase_orders ENABLE ROW LEVEL SECURITY');
            DB::statement('ALTER TABLE purchase_adjustments ENABLE ROW LEVEL SECURITY');
        }
    }

    public function down(): void
    {
        if (DB::table('purchase_orders')->exists() || DB::table('purchase_adjustments')->exists()) {
            throw new RuntimeException('Purchase orders or adjustments exist. Restore a pre-migration backup to roll back.');
        }
        Schema::dropIfExists('purchase_adjustments');
        Schema::table('purchases', function (Blueprint $table): void {
            $table->dropForeign(['purchase_order_id']);
            $table->dropUnique(['purchase_order_id']);
        });
        Schema::table('purchases', fn (Blueprint $table) => $table->dropColumn(['purchase_order_id', 'adjustment_cents']));
        Schema::dropIfExists('purchase_orders');
    }
};
