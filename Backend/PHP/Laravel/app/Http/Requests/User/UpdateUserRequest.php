<?php

namespace App\Http\Requests\User;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use App\Enums\UserStatusEnum;
use App\Models\User;

class UpdateUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize(): bool
    {
        return Auth::check()
            && $this->user instanceof User
            && Auth::user()->id === $this->user->id;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $rules = [
            'name' => ['nullable','string'],
            'lastname' => ['nullable','string'],
            'patronymic' => ['nullable','string'],
            'email' => [
                'nullable', 'string', 'email', 'max:255',
                Rule::unique('users')->ignore($this->user()->id),
            ],
            'status' => ['nullable', 'in:' . implode(',', UserStatusEnum::values())],
            'slogan' => ['nullable','string'],
            'birthday' => ['nullable','date'],
            'education' => ['nullable','string'],
            'work' => ['nullable','string'],
            'website' => ['nullable','url'],
            'address' => ['nullable','string'],
            'city' => ['nullable','string'],
            'region' => ['nullable','string'],
            'latitude' => ['nullable','numeric'],
            'longitude' => ['nullable','numeric'],
            'promo_description' => ['nullable','string'],
            'about' => ['nullable','string'],
            'meta' => ['nullable','array'],
            'last_seen_at' => ['nullable','date'],
            'competencies' => ['nullable', 'array', 'distinct'],
            'competencies.*' => ['integer', 'exists:user_competencies_dictionary,id'],
            'improvements' => ['nullable', 'array', 'distinct'],
            'improvements.*' => ['integer', 'exists:user_improvements_dictionary,id'],
            'resources' => ['nullable', 'array', 'distinct'],
            'resources.*' => ['integer', 'exists:resources_dictionary,id'],
            'participation' => ['nullable', 'array', 'distinct'],
            'participation.*' => ['integer', 'exists:participations_dictionary,id'],
        ];

        return $rules;
    }
}
