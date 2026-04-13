<?php

namespace App\Commands\Comment;

use Illuminate\Http\Request;
use App\Contracts\Commands\CreatedFromRequest;
use App\Models\Comment;

class DeleteComment implements CreatedFromRequest
{
    /**
     * @param Comment $comment
     */
    public function __construct(protected readonly Comment $comment)
    {}

    public function perform()
    {
        $this->comment->delete();
    }

    public static function fromRequest(Request $request): static
    {
        return new static($request->route('comment'));
    }
}
