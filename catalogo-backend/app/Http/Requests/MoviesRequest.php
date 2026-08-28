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
        return false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|unique:movies,title|string|max:255',
            'synopsis' => 'required|string|max:5120',
            'year' => 'required|digits:4|integer|min:1888|max:' . now()->year,
            'category_id' => 'required|integer|exists:categories,id',
            'cover' => 'required|image|max:5120',
            'link' => 'required|string|max:5120',
            'user_id' => 'required|integer|exists:users,id',
        ];
    }
}
