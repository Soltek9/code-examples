<?php

namespace App\Traits;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use App\Enums\CommentTypeEnum;
use App\Models\Comment;

trait HasComments
{
    /**
     * All comments on the entity.
     */
    public function comments(): MorphMany
    {
        return $this->morphMany(Comment::class, 'commentable');
    }

    /**
     * Questions only.
     */
    public function questions(): MorphMany
    {
        return $this->comments()->where('type', CommentTypeEnum::QUESTION->value);
    }

    /**
     * Suggestions only.
     */
    public function suggestions(): MorphMany
    {
        return $this->comments()->where('type', CommentTypeEnum::SUGGESTION->value);
    }

    /**
     * Opinions only.
     */
    public function opinions(): MorphMany
    {
        return $this->comments()->where('type', CommentTypeEnum::OPINION->value);
    }

    /**
     * Standard comments.
     */
    public function defaultComments(): MorphMany
    {
        return $this->comments()->where('type', CommentTypeEnum::DEFAULT->value);
    }

    /**
     * Scope: filter by comment type.
     *
     * @param  Builder $query
     * @param  string|CommentTypeEnum $type
     * @return Builder
     */
    public function scopeWhereCommentType(Builder $query, string|CommentTypeEnum $type): Builder
    {
        $value = $type instanceof CommentTypeEnum ? $type->value : strtolower($type);
        return $query->whereHas('comments', fn ($q) => $q->where('type', $value));
    }

    /**
     * Scope: only with questions.
     *
     * @param  Builder $query
     * @return Builder
     */
    public function scopeWithQuestions(Builder $query): Builder
    {
        return $query->whereCommentType(CommentTypeEnum::QUESTION);
    }

    /**
     * Scope: only with suggestions.
     *
     * @param  Builder $query
     * @return Builder
     */
    public function scopeWithSuggestions(Builder $query): Builder
    {
        return $query->whereCommentType(CommentTypeEnum::SUGGESTION);
    }
}
