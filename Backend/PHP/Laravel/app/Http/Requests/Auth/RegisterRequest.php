<?php

namespace App\Http\Requests\Auth;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\ValidationException;
use App\Rules\EmailValidationRules;
use App\Rules\PasswordValidationRules;
use App\Models\User;
use function response;

class RegisterRequest extends FormRequest
{
    use EmailValidationRules, PasswordValidationRules;

    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'lastname' => ['nullable', 'string', 'max:255'],
            'login' => $this->emailRegistrationRules(),
            'password' => $this->passwordRegistrationRules(),
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        $exception = new ValidationException($validator);

        throw new HttpResponseException(
            response()->json([
                'registration_type' => User::AUTH_TYPE_EMAIL,
                'message' => $exception->getMessage(),
                'errors' => $exception->errors()
            ], JsonResponse::HTTP_UNPROCESSABLE_ENTITY)
        );
    }
}
