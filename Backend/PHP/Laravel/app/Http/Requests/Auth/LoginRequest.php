<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;
use App\Rules\EmailValidationRules;
use App\Rules\PasswordValidationRules;

class LoginRequest extends FormRequest
{
    use EmailValidationRules, PasswordValidationRules;

    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'login' => $this->emailRules(),
            'password' => $this->passwordRules(),
        ];
    }
}
