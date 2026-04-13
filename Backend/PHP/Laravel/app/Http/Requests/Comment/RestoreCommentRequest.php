<?php

namespace App\Http\Requests\Comment;

use Illuminate\Http\JsonResponse;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Support\Facades\Auth;
use App\Models\Comment;

class RestoreCommentRequest extends FormRequest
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
     * Load the comment model instance from the database.
     * 
     * This method is automatically called after validation.
     * It fetches the Comment by its ID from the route parameter '{comment}'.
     * If the comment does not exist, a 404 HTTP exception will be thrown.
     *
     * @return void
     */
    protected function passedValidation(): void
    {
        $comment = Comment::withTrashed()->findOrFail($this->route('comment'));

        if ($this->user()->id !== $comment->author_id) {
            throw new HttpResponseException(response()->json([
                'error' => 'NotTheAuthor',
                'message' => 'You are not the author of this comment.',
            ], JsonResponse::HTTP_FORBIDDEN));
        }

        $this->comment = $comment;
    }
}
