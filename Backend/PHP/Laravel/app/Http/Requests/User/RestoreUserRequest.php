<?php

namespace App\Http\Requests\User;

use Illuminate\Foundation\Http\FormRequest;
use App\Models\User;

class RestoreUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [];
    }

    /**
     * Load the user model instance from the database.
     * 
     * This method is automatically called after validation.
     * It fetches the User by its ID from the route parameter '{user}'.
     * If the user does not exist, a 404 HTTP exception will be thrown.
     *
     * @return void
     */
    protected function passedValidation(): void
    {
        $this->user = User::withTrashed()->findOrFail($this->route('user'));
    }
}
