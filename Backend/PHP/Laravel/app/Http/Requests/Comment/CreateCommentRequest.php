<?php

namespace App\Http\Requests\Comment;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Contracts\Commentable;
use App\Enums\CommentTypeEnum;

class CreateCommentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize(): bool
    {
        return Auth::check() && $this->route('entity') instanceof Commentable;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules()
    {
        return [
            'parent_id' => 'nullable|integer|exists:comments,id',
            'text' => 'required|string|min:1|max:65535',
        ];
    }

    /**
     * Get the comment type (enum), if specified
     */
    public function commentType(): ?CommentTypeEnum
    {
        $plural = $this->route('type');
        return $plural ? CommentTypeEnum::fromPlural($plural) : CommentTypeEnum::DEFAULT;
    }
}
