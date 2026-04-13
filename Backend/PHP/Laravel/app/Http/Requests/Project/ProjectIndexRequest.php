<?php

namespace App\Http\Requests\Project;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Enums\Project\ProjectTypeEnum;
use App\Enums\Project\ProjectStageEnum;

class ProjectIndexRequest extends FormRequest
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
            'query' => 'nullable|string',
            'type' => ['nullable', 'in:' . implode(',', ProjectTypeEnum::values())],
            'stage' => ['nullable', 'in:' . implode(',', ProjectStageEnum::values())],
        ];
    }
}
