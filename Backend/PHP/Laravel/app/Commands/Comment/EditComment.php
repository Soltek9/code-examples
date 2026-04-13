<?php

namespace App\Commands\Comment;

use Illuminate\Http\Request;
use App\Contracts\Commands\CreatedFromRequest;
use App\Models\Comment;

class EditComment implements CreatedFromRequest
{
    /**
     * @param Comment $comment
     * @param string $text
     */
    public function __construct(
        protected readonly Comment $comment,
        protected readonly string $text
    )
    {}

    /**
     * @return Comment
     */
    public function perform(): Comment
    {
        $this->comment->fill([
            'comment' => $this->text,
            'edited' => true,
        ])->save();

        return $this->comment->refresh();
    }

    /**
     * @param Request $request
     * @return static
     */
    public static function fromRequest(Request $request): static
    {
        return new static($request->route('comment'), $request->input('text'));
    }
}
