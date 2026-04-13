<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasTimestamps;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Model;
use App\Enums\CommentTypeEnum;
use App\Traits\BelongsToAuthor;

class Comment extends Model
{
    use BelongsToAuthor,
        HasFactory,
        HasTimestamps,
        SoftDeletes;

    const CHILDREN_DEFAULT_LIMIT = 5;

    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'comments';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'parent_id',
        'author_id',
        'type',
        'comment',
        'edited'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'commentable_id',
        'commentable_type',
    ];

    /**
     * The attributes that should be cast.
     * 
     * @var list<string>
     */
    protected $casts = [
        'type' => CommentTypeEnum::class, // Laravel automatically converts a string from the database to an Enum
        'edited' => 'bool',
    ];

    protected $with = ['author'];

    public function commentable(): MorphTo
    {
        return $this->morphTo();
    }

    public function children(): HasMany
    {
        return $this->hasMany(Comment::class, 'parent_id')->orderBy('created_at', 'asc');
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(Comment::class, 'parent_id');
    }

    public function authorId(): int
    {
        return $this->author->id;
    }

    public function parentId(): ?int
    {
        return $this->parent?->id;
    }
}
