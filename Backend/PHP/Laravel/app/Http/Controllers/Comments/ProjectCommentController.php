<?php

namespace App\Http\Controllers\Comments;

use Illuminate\Http\JsonResponse;
use App\Commands\Comment\CreateNewComment;
use App\Http\Controllers\Controller;
use App\Http\Requests\Comment\CommentIndexRequest;
use App\Http\Requests\Comment\CreateCommentRequest;
use App\Http\Resources\CommentResource;
use App\Queries\Comment\CommentIndexQuery;
use App\Models\Project;

class ProjectCommentController extends Controller
{
    public function index(CommentIndexRequest $request, CommentIndexQuery $query, Project $entity): JsonResponse
    {
        return response()->json(CommentResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }

    public function store(CreateCommentRequest $request, Project $entity): JsonResponse
    {
        return response()->json(new CommentResource(CreateNewComment::fromRequest($request)->perform()), JsonResponse::HTTP_CREATED);
    }
}
