<?php

namespace App\Http\Requests\Project;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Models\Project;

class RestoreProjectRequest extends FormRequest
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
     * Load the project model instance from the database.
     * 
     * This method is automatically called after validation.
     * It fetches the Project by its ID from the route parameter '{project}'.
     * If the project does not exist, a 404 HTTP exception will be thrown.
     *
     * @return void
     */
    protected function passedValidation(): void
    {
        $this->project = Project::withTrashed()->findOrFail($this->route('project'));
    }
}
