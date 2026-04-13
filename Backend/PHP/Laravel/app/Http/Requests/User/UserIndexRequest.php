<?php

namespace App\Http\Requests\User;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Enums\UserStatusEnum;
use App\Models\User;

class UserIndexRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return Auth::check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules()
    {
        return [
            'query' => ['nullable', 'string'],
            'status' => ['nullable', 'in:' . implode(',', UserStatusEnum::values())],
            'age_from' => ['nullable', 'integer', 'min:' . User::AGE_FROM_DEFAULT, 'max:' . User::AGE_TO_DEFAULT],
            'age_to' => ['nullable', 'integer', 'min:' . User::AGE_FROM_DEFAULT, 'max:' . User::AGE_TO_DEFAULT, 'gte:age_from'],
            'city' => ['nullable', 'string'],
        ];
    }
}
