<?php

namespace App\Http\Controllers\Comments;

use Illuminate\Http\JsonResponse;
use App\Commands\Comments\PinComment;
use App\Commands\Comments\UnpinComment;
use App\Http\Controllers\Controller;
use App\Http\Requests\Comment\PinCommentRequest;
use App\Models\Comment;

class PinCommentController extends Controller
{
    public function store(
        PinCommentRequest $request,
        Comment $comment,
        UnpinComment $unpinCommand,
        PinComment $pinCommand
    ) {
        $unpinCommand->perform($request);
        $pinCommand->perform($request);

        return response()->json([], JsonResponse::HTTP_CREATED);
    }

    public function destroy(
        PinCommentRequest $request,
        Comment $comment,
        UnpinComment $unpinCommand
    ) {
        $unpinCommand->perform($request);

        return response()->json([], JsonResponse::HTTP_NO_CONTENT);
    }
}
