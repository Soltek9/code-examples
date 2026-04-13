<?php

namespace App\Commands\Comment;

use App\Http\Requests\Comment\PinCommentRequest;
use App\Models\Comment;
use DB;

class PinComment
{
    public function perform(PinCommentRequest $request)
    {
        DB::insert(
            'insert into pinned_comments (user_id, comment_id, created_at, updated_at) values (?, ?, ?, ?)',
            [$request->user()->id, $request->comment->id, now(), now()]
        );
    }
}
