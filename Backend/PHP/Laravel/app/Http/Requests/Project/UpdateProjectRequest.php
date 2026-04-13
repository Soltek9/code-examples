<?php

namespace App\Http\Requests\Project;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Enums\Project\ProjectStageEnum;
use App\Enums\Project\ProjectStatusEnum;
use App\Enums\Project\ProjectTypeEnum;
use App\Models\Project;

class UpdateProjectRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return Auth::check()
            && $this->route('project') instanceof Project
            && Auth::user()->id === $this->route('project')->author_id;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules()
    {
        return [
            'name' => ['nullable','string'],
            'type' => ['nullable', 'in:' . implode(',', ProjectTypeEnum::values())],
            'stage' => ['nullable', 'in:' . implode(',', ProjectStageEnum::values())],
            'status' => ['nullable', 'in:' . implode(',', ProjectStatusEnum::values())],
            'website' => ['nullable','url'],
            'address' => ['nullable','string'],
            'city' => ['nullable','string'],
            'region' => ['nullable','string'],
            'latitude' => ['nullable','numeric'],
            'longitude' => ['nullable','numeric'],
            'description' => ['nullable','string'],
            'env_factor' => ['nullable','string'],
            'expected_result' => ['nullable','string'],
            'initial_state' => ['nullable','string'],
            'necessary_actions' => ['nullable','string'],
            'implementation' => ['nullable','string'],
            'published_at' => ['nullable','date'],
            'meta' => ['nullable','array'],
        ];
    }
};
