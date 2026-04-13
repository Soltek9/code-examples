<?php

namespace App\Http\Requests\ProjectStep;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Enums\ProjectStepStatusEnum;

class ProjectStepIndexRequest extends FormRequest
{
    public function authorize()
    {
        return Auth::check();
    }

    public function rules()
    {
        return [
            'status' => ['nullable', 'in:' . implode(',', ProjectStepStatusEnum::values())],
        ];
    }
}
