<?php

namespace App\Rules;

use Illuminate\Validation\Rules\Password;

trait PasswordValidationRules
{
    /**
     * Get the validation rules used to validate passwords.
     *
     * @return array
     */
    protected function passwordRules()
    {
        return ['required', 'string'];
    }

    /**
     * Get the validation rules used to validate email.
     *
     * @return array
     */
    protected function passwordRegistrationRules(): array
    {
        return array_merge($this->passwordRules(), [Password::defaults(), 'confirmed']);
    }
}
