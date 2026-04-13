<?php

namespace App\Http\Requests\ProjectStep;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use App\Models\ProjectStep;

class ShowProjectStepRequest extends FormRequest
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
        return [];
    }

    /**
     * Load the project step model instance from the database.
     * 
     * This method is automatically called after validation.
     * It fetches the ProjectStep by its ID from the route parameter '{step}'.
     * If the step does not exist, a 404 HTTP exception will be thrown.
     *
     * @return void
     */
    protected function passedValidation(): void
    {
        $this->step = ProjectStep::where('id', $this->route('step'))->firstOrFail();
    }
}
