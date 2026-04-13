<?php

namespace App\Http\Controllers\Comments;

use Illuminate\Http\JsonResponse;
use App\Commands\Comment\EditComment;
use App\Commands\Comment\DeleteComment;
use App\Commands\Comment\RestoreComment;
use App\Http\Controllers\Controller;
use App\Http\Requests\Comment\DeleteCommentRequest;
use App\Http\Requests\Comment\RestoreCommentRequest;
use App\Http\Requests\Comment\UpdateCommentRequest;
use App\Http\Resources\CommentResource;
use App\Models\Comment;

class CommentController extends Controller
{
    public function update(UpdateCommentRequest $request, Comment $comment): JsonResponse
    {
        return response()->json(new CommentResource(EditComment::fromRequest($request)->perform()), JsonResponse::HTTP_OK);
    }

    public function destroy(DeleteCommentRequest $request, Comment $comment): JsonResponse
    {
        DeleteComment::fromRequest($request)->perform();

        return response()->json([], JsonResponse::HTTP_NO_CONTENT);
    }

    public function restore(RestoreCommentRequest $request): JsonResponse
    {
        return response()->json(new CommentResource(RestoreComment::fromRequest($request)->perform()), JsonResponse::HTTP_OK);
    }
}
