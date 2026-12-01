<?php

namespace App\Http\Requests;

use App\Services\PostDisbursement;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveDisbursementRequest extends FormRequest
{
    public function rules(): array
    {
        $posted = $this->input('status') === 'posted';
        $purpose = $this->input('purpose');
        $requiredFor = fn (...$purposes) => $posted && in_array($purpose, $purposes, true) ? 'required' : 'nullable';
        $money = ['numeric', 'min:0', 'max:99999999.99', 'decimal:0,2'];

        return [
            'draft_id' => ['nullable', 'uuid'],
            'status' => ['required', Rule::in(['draft', 'posted'])],
            'purpose' => ['required', Rule::in(array_keys(PostDisbursement::PAYEE_KINDS))],
            'payee_key' => ['required', 'string', 'max:100'],
            'payment_date' => ['required', 'date_format:Y-m-d'],
            'method' => ['required', Rule::in(['Cash', 'Bank Transfer', 'Check', 'E-Wallet', 'Credit Card'])],
            'cash_account_id' => ['required', 'uuid'],
            'reference' => ['nullable', 'string', 'max:120'],
            'notes' => ['nullable', 'string', 'max:500'],
            'amount' => ['nullable', ...$money],
            'allocations' => ['sometimes', 'array', 'list', 'max:100'],
            'allocations.*' => ['array:id,amount'],
            'allocations.*.id' => ['required', 'uuid', 'distinct'],
            'allocations.*.amount' => ['required', ...$money, 'gt:0'],
            'details' => ['sometimes', 'array:description,expected_date,repayment_method,external_reference,agreement_reference,purchase_order_id,source_id,subtype,period,principal,interest,fees,penalties,account_title,recoverable_from'],
            'details.description' => [$posted && ! in_array($purpose, ['supplier', 'expense'], true) ? 'required' : 'nullable', 'string', 'max:250'],
            'details.expected_date' => [$requiredFor('employee_advance', 'employee_loan'), 'date_format:Y-m-d', ...($purpose === 'card_payment' ? [] : ['after_or_equal:payment_date'])],
            'details.repayment_method' => [$requiredFor('employee_loan'), Rule::in(['payroll', 'direct'])],
            'details.external_reference' => ['nullable', 'string', 'max:120'],
            'details.agreement_reference' => ['nullable', 'string', 'max:120'],
            'details.purchase_order_id' => ['nullable', 'uuid'],
            'details.source_id' => [$requiredFor('loan_repayment', 'card_payment', 'customer_refund', 'tax', 'contribution'), 'uuid'],
            'details.subtype' => [$requiredFor('customer_refund', 'tax', 'contribution'), Rule::in(match ($purpose) {
                'customer_refund' => PostDisbursement::REFUND_TYPES,
                'tax' => PostDisbursement::TAX_TYPES,
                'contribution' => PostDisbursement::CONTRIBUTION_TYPES,
                default => [],
            })],
            'details.period' => [$requiredFor('tax', 'contribution'), 'date_format:Y-m'],
            'details.principal' => ['nullable', ...$money],
            'details.interest' => ['nullable', ...$money],
            'details.fees' => ['nullable', ...$money],
            'details.penalties' => ['nullable', ...$money],
            'details.account_title' => [$requiredFor('general'), Rule::in(PostDisbursement::ACCOUNT_TITLES)],
            'details.recoverable_from' => ['nullable', 'string', 'max:100'],
            'attachment' => ['nullable', 'array:name,mime,content'],
            'attachment.name' => ['required_with:attachment', 'string', 'max:160', 'regex:/^[^\\\\\/\x00-\x1f]+$/u'],
            'attachment.mime' => ['required_with:attachment', Rule::in(['image/png', 'image/jpeg', 'application/pdf'])],
            'attachment.content' => ['required_with:attachment', 'string', 'max:13981016'],
        ];
    }
}
