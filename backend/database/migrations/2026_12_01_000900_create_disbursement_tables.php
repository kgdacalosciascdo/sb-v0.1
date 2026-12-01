<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('disbursement_payees', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignUuid('company_id')->constrained()->restrictOnDelete();
            $table->string('code', 40);
            $table->string('name', 160);
            $table->string('kind', 30);
            $table->timestamps();
            $table->unique(['company_id', 'code']);
        });
        Schema::create('disbursement_obligations', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignUuid('company_id')->constrained()->restrictOnDelete();
            $table->string('payee_key', 100);
            $table->string('purpose', 32);
            $table->string('number', 80);
            $table->string('description', 250);
            $table->string('subtype', 40)->nullable();
            $table->string('period', 7)->nullable();
            $table->date('document_date');
            $table->date('due_date')->nullable();
            $table->unsignedBigInteger('original_cents');
            $table->unsignedBigInteger('balance_cents');
            $table->json('details')->nullable();
            $table->timestamps();
            $table->unique(['company_id', 'purpose', 'number']);
            $table->index(['company_id', 'payee_key', 'purpose']);
        });
        Schema::create('disbursements', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignUuid('company_id')->constrained()->restrictOnDelete();
            $table->foreignUuid('cash_account_id')->constrained()->restrictOnDelete();
            $table->foreignUuid('refund_receipt_id')->nullable()->constrained('collection_receipts')->restrictOnDelete();
            $table->uuid('submission_key');
            $table->string('request_hash', 64);
            $table->string('number', 40)->nullable();
            $table->string('status', 12);
            $table->string('purpose', 32);
            $table->string('payee_key', 100);
            $table->date('payment_date');
            $table->unsignedBigInteger('amount_cents');
            $table->unsignedBigInteger('open_cents')->default(0);
            $table->unsignedBigInteger('cash_out_cents')->default(0);
            $table->json('snapshot');
            $table->timestamps();
            $table->unique(['company_id', 'submission_key']);
            $table->unique(['company_id', 'number']);
            $table->index(['company_id', 'status', 'payment_date']);
            $table->index(['company_id', 'payee_key', 'purpose']);
        });
        Schema::create('disbursement_attachments', function (Blueprint $table): void {
            $table->foreignUuid('disbursement_id')->primary()->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('mime', 100);
            $table->longText('content');
        });
        if (DB::connection()->getDriverName() === 'pgsql') {
            foreach (['disbursement_payees', 'disbursement_obligations', 'disbursements', 'disbursement_attachments'] as $table) {
                DB::statement("ALTER TABLE {$table} ENABLE ROW LEVEL SECURITY");
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('disbursement_attachments');
        Schema::dropIfExists('disbursements');
        Schema::dropIfExists('disbursement_obligations');
        Schema::dropIfExists('disbursement_payees');
    }
};
