<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;
use App\Contracts\Commentable;
use App\Contracts\Sluggable;
use App\Enums\Project\ProjectStageEnum;
use App\Enums\Project\ProjectStatusEnum;
use App\Enums\Project\ProjectTypeEnum;
use App\Models\Dictionaries\FocusDictionary;
use App\Traits\Media\HasThumbnails;
use App\Traits\HasComments;
use App\Traits\BelongsToAuthor;
use App\Models\ProjectStep;
use App\Models\User;
use App\Models\Comment;

class Project extends Model implements HasMedia, Sluggable, Commentable
{
    use BelongsToAuthor,
        HasFactory,
        InteractsWithMedia,
        HasSlug,
        HasThumbnails,
        HasComments,
        SoftDeletes;

    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'projects';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'author_id',
        'name',
        'slug',
        'type',
        'stage',
        'status',
        'website',
        'address',
        'city',
        'region',
        'latitude',
        'longitude',
        'description',
        'env_factor',
        'expected_result',
        'initial_state',
        'necessary_actions',
        'implementation',
        'meta',
        'published_at',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [];

    /**
     * The attributes that should be cast.
     * 
     * @var list<string>
     */
    protected $casts = [
        'stage' => ProjectStageEnum::class, // Laravel automatically converts a string from the database to an Enum
        'status' => ProjectStatusEnum::class,
        'type' => ProjectTypeEnum::class,
        'meta' => 'array',
        'published_at' => 'datetime',
    ];

    /**
     * The attributes that should be loaded by default.
     *
     * @var list<string>
     */
    protected $with = [];

    /**
     * Register the media conversions.
     *
     * @param Media|null $media
     * @throws \Spatie\Image\Exceptions\InvalidManipulation
     * @return void
     */
    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaCollection('previews')
            ->singleFile()
            ->registerMediaConversions(function (Media $media) {
                $this->registerThumbnailConversions(
                    $this->allowedConversions($this, 'previews')
                );
            });
    }

    /**
     * Get the slug options for the project.
     *
     * @return \Spatie\Sluggable\SlugOptions
     */
    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom('name')
            ->saveSlugsTo('slug')
            ->doNotGenerateSlugsOnUpdate();
    }

    // Attributes

    protected function location(): Attribute
    {
        return Attribute::make(
            get: fn () => collect([$this->city, $this->region])->filter()->implode(', '),
        );
    }

    // Scopes

    /**
     * @param Builder $query
     * @return Builder
     */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where($this->table . '.status', ProjectStatusEnum::PUBLISHED->value);
    }

    /**
     * @param Builder $query
     * @param string $search
     * @return Builder
     */
    public function scopeSearchByName(Builder $query, string $search): Builder
    {
        return $query->where($this->table . '.name', 'ILIKE', '%' . trim($search) . '%');
    }

    /**
     * @param Builder $query
     * @param int $userId
     * @return Builder
     */
    public function scopeByAuthor(Builder $query, int $userId): Builder
    {
        return $query->where($this->table . '.author_id', $userId);
    }

    /**
     * @param Builder $query
     * @param string $type
     * @return Builder
     */
    public function scopeFilterByType(Builder $query, string $type): Builder
    {
        return $query->where($this->table . '.type', $type);
    }

    /**
     * @param Builder $query
     * @param int $stage
     * @return Builder
     */
    public function scopeFilterByStage(Builder $query, int $stage): Builder
    {
        return $query->where($this->table . '.stage', $stage);
    }

    // Relationships

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class)
            ->withPivot('role', 'created_at', 'updated_at')
            ->withTimestamps();
    }

    public function steps(): HasMany
    {
        return $this->hasMany(ProjectStep::class);
    }

    public function focusable(): MorphMany
    {
        return $this->morphMany(FocusDictionary::class, 'focusable');
    }
}
