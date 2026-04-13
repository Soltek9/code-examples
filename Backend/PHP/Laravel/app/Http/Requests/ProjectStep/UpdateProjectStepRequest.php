<?php

namespace App\Http\Requests\ProjectStep;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Enums\ProjectStepStatusEnum;
use App\Models\Project;
use App\Models\ProjectStep;

class UpdateProjectStepRequest extends FormRequest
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
            && $this->route('step') instanceof ProjectStep
            && $this->route('project')->id === $this->route('step')->project_id
            && $this->route('project')->author_id === $this->user()->id || $this->route('step')->user_id === $this->user()->id;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules()
    {
        return [
            'user_id' => 'nullable|integer|exists:users,id',
            'name' => ['nullable','string'],
            'status' => ['nullable', 'in:' . implode(',', ProjectStepStatusEnum::values())],
            'description' => ['nullable', 'string'],
            'started_at' => ['nullable', 'date'],
            'finished_at' => [
                'nullable',
                'date',
                'after:started_at',
            ],
        ];
    }
};
