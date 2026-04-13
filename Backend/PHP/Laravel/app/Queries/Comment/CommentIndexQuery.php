<?php

namespace App\Queries\Comment;

use Illuminate\Contracts\Pagination\CursorPaginator;
use Illuminate\Database\Eloquent\Builder;
use App\Http\Requests\Comment\CommentIndexRequest;
use App\Contracts\Commentable;
use App\Enums\CommentTypeEnum;
use App\Traits\OrdersResults;
use App\Traits\PaginatesResults;
use App\Models\Comment;

class CommentIndexQuery
{
    use PaginatesResults, OrdersResults;

    public function execute(CommentIndexRequest $request): CursorPaginator
    {
        $query = $this->baseQuery($request);

        // Extract commentable and type from request
        $commentable = $this->extractCommentable($request);
        $typeEnum = $request->commentType();

        // Filter: only comments for the desired entity
        if ($commentable) {
            $query->where('commentable_type', get_class($commentable))
                  ->where('commentable_id', $commentable->id);
        }

        // Filter: by type
        if ($typeEnum) {
            $query->where('type', $typeEnum);
        }

        // Filter: parent_id
        if ($request->has('parent_id')) {
            $query->where('comments.parent_id', $request->input('parent_id'));
        } else {
            $query->whereNull('comments.parent_id');
        }

        $query->with([
            'children' => fn($q) => $q->limit(Comment::CHILDREN_DEFAULT_LIMIT),
        ])->withCount('children'); // Add the children_count field

        if ($request->user()) {
           // $this->addPinnedCommentsQuery($query, $request);
        }

        $this->addOrderBy($query, $request);

        return $query->cursorPaginate($this->itemsPerPage($request));
    }

    private function extractCommentable(CommentIndexRequest $request): ?Commentable
    {
        if ($request->route('entity') instanceof Commentable) {
            return $request->route('entity');
        }
        return null;
    }

    public function allowedSortOrders(): array
    {
        return [
            'published_at' => 'comments.created_at',
            'popularity' => 'popularity'
        ];
    }

    protected function defaultSort(): string
    {
        return 'published_at';
    }

    private function addPinnedCommentsQuery(Builder $query, CommentIndexRequest $request): void
    {
        $query->addSelect(DB::raw('pinned_comments.comment_id > 0 as pinned_comment'));

        $query->leftJoin('pinned_comments', function ($join) use ($request) {
            $join->on('pinned_comments.comment_id', '=', 'comments.id')
                ->where('pinned_comments.user_id', $request->user()->id);
        });

        $query->orderBy('pinned_comment', 'desc');
    }

    protected function baseQuery(CommentIndexRequest $request): Builder
    {
        return Comment::query();
    }
}
