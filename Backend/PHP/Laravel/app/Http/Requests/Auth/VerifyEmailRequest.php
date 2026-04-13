<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;

class VerifyEmailRequest extends FormRequest
{
    public function authorize()
    {
        if (!hash_equals((string) $this->route('hash'), sha1($this->user->getEmailForVerification()))) {
            return false;
        }

        return true;
    }

    public function rules()
    {
        return [];
    }
}
