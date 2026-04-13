<?php

namespace App\Commands\Comment;

use App\Http\Requests\Comment\PinCommentRequest;
use App\Models\Comment;
use DB;

class UnpinComment
{
    public function perform(PinCommentRequest $request)
    {
        DB::delete(
            'delete from pinned_comments where user_id = ?',
            [$request->user()->id]
        );
    }
}
