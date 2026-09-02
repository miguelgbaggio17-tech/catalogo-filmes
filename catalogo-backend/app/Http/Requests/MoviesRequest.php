<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class MoviesRequest extends FormRequest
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
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $coverRequired = $this->isMethod('post') ? 'required' : 'nullable';
        $coverRules = $this->hasFile('cover')
            ? [$coverRequired, 'image', 'max:5120']
            : [$coverRequired, 'url', 'max:2048'];

        return [
            'name' => 'required|string|max:255',
            'synopsis' => 'required|string|max:5120',
            'year' => 'required|digits:4|integer|min:1888|max:' . now()->year,
            'category_id' => 'required|integer|exists:categories,id',
            'cover' => $coverRules,
            'link' => 'required|string|max:5120',
            'user_id' => 'required|integer|exists:users,id',
        ];
    }
}
