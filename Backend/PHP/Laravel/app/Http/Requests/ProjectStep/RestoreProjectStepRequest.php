<?php

namespace App\Http\Requests\ProjectStep;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Models\ProjectStep;

class RestoreProjectStepRequest extends FormRequest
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
        return [];
    }

    /**
     * Load the step model instance from the database.
     * 
     * This method is automatically called after validation.
     * It fetches the ProjectStep by its ID from the route parameter '{step}'.
     * If the step does not exist, a 404 HTTP exception will be thrown.
     *
     * @return void
     */
    protected function passedValidation(): void
    {
        $this->step = ProjectStep::withTrashed()->findOrFail($this->route('step'));
    }
}
