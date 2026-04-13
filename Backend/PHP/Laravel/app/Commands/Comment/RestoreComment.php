<?php

namespace App\Commands\Comment;

use App\Http\Requests\Comment\RestoreCommentRequest;
use App\Models\Comment;

class RestoreComment
{
    /**
     * @param Comment $comment
     */
    public function __construct(protected readonly Comment $comment)
    {}

    public function perform(): Comment
    {
        $this->comment->restore();
        return $this->comment;
    }

    public static function fromRequest(RestoreCommentRequest $request): static
    {
        return new static($request->comment);
    }
}
