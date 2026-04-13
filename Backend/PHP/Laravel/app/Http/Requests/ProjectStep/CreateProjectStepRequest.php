<?php

namespace App\Http\Requests\ProjectStep;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Enums\ProjectStepStatusEnum;
use App\Models\Project;

class CreateProjectStepRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize(): bool
    {
        return Auth::check()
            && $this->route('project') instanceof Project
            && $this->route('project')->author_id === $this->user()->id;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'user_id' => 'nullable|integer|exists:users,id',
            'name' => 'required|string',
            'status' => ['nullable', 'in:' . implode(',', ProjectStepStatusEnum::values())],
            'description' => 'required|string|min:1|max:65535',
            'started_at' => [
                'nullable',
                'date',
                'after_or_equal:today',
            ],
            'finished_at' => [
                'nullable',
                'date',
                'after:started_at',
            ],
        ];
    }
}
