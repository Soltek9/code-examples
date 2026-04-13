<?php

namespace App\Http\Requests\Project;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Enums\Project\ProjectStageEnum;
use App\Enums\Project\ProjectTypeEnum;

class CreateProjectRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize(): bool
    {
        return Auth::check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|string',
            'type' => ['required', 'in:' . implode(',', ProjectTypeEnum::values())],
            'stage' => ['nullable', 'in:' . implode(',', ProjectStageEnum::values())],
            'region' => 'nullable|string',
            'description' => 'required|string|min:1|max:65535',
            'env_factor' => 'required|string|min:1|max:65535',
            'expected_result' => 'required|string|min:1|max:65535',
            'initial_state' => 'required|string|min:1|max:65535',
            'necessary_actions' => 'required|string|min:1|max:65535',
            'implementation' => 'required|string|min:1|max:65535',
        ];
    }
}
