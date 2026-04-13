<?php

namespace App\Http\Requests\Comment;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use App\Enums\CommentTypeEnum;

class CommentIndexRequest extends FormRequest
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
            'parent_id' => 'nullable|integer|exists:comments,id',
            'type' => ['nullable', 'string', Rule::in(CommentTypeEnum::pluralKeys())],
        ];
    }

    /**
     * Get the comment type (enum), if specified
     */
    public function commentType(): ?CommentTypeEnum
    {
        $plural = $this->route('type');
        return $plural ? CommentTypeEnum::fromPlural($plural) : null;
    }
}
