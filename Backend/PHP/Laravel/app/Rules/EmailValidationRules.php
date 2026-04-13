<?php

namespace App\Rules;

use Illuminate\Validation\Rule;
use App\Models\User;

trait EmailValidationRules
{
    /**
     * Get the validation rules used to validate email.
     *
     * @return array
     */
    protected function emailRules(): array
    {
        return  ['required', 'string', 'email', 'max:255'];
    }

    /**
     * Get the validation rules used to validate email.
     *
     * @return array
     */
    protected function emailRegistrationRules(): array
    {
        return array_merge($this->emailRules(), [
            Rule::unique(User::class, User::AUTH_TYPE_EMAIL)
        ]);
    }
}
