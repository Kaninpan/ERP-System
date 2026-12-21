<?php

namespace App\Http\Requests\Products;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveProductRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'sku' => [
                'required',
                'string',
                'max:64',
                Rule::unique('products', 'sku')
                    ->where('team_id', $this->user()?->current_team_id)
                    ->ignore($this->route('product')),
            ],
            'name' => ['required', 'string', 'max:255'],
            'category_id' => [
                'nullable',
                Rule::exists('categories', 'id')
                    ->where('team_id', $this->user()?->current_team_id),
            ],
            'description' => ['nullable', 'string', 'max:2000'],
            'unit' => ['required', 'string', 'max:32'],
            'cost_price' => ['required', 'decimal:0,2', 'min:0', 'max:9999999999.99'],
            'sale_price' => ['required', 'decimal:0,2', 'min:0', 'max:9999999999.99'],
            'is_active' => ['required', 'boolean'],
        ];
    }
}
