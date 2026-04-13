<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\MorphToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\SoftDeletes;
use Tymon\JWTAuth\Contracts\JWTSubject;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;
use App\Enums\UserStatusEnum;
use App\Models\Dictionaries\ParticipationDictionary;
use App\Models\Dictionaries\ResourceDictionary;
use App\Models\Dictionaries\UserCompetencyDictionary;
use App\Models\Dictionaries\UserImprovementDictionary;
use App\Models\Project;
use App\Models\Comment;
use App\Models\Pivots\Resourceable;
use App\Models\Pivots\Participationable;
use App\Traits\Media\HasThumbnails;

class User extends Authenticatable implements JWTSubject, HasMedia
{
    use HasFactory,
        Notifiable,
        InteractsWithMedia,
        HasSlug,
        HasThumbnails,
        SoftDeletes;

    const AUTH_TYPE_EMAIL = 'email';

    const AGE_FROM_DEFAULT = 18;
    const AGE_TO_DEFAULT = 100;

    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'users';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'lastname',
        'patronymic',
        'slug',
        'email',
        'email_verified_at',
        'password',
        'status',
        'slogan',
        'birthday',
        'education',
        'work',
        'website',
        'address',
        'city',
        'region',
        'latitude',
        'longitude',
        'promo_description',
        'about',
        'meta',
        'last_seen_at',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'status' => UserStatusEnum::class,
            'birthday' => 'date',
            'meta' => 'array',
            'last_seen_at' => 'datetime',
        ];
    }

    /**
     * The attributes that should be loaded by default.
     *
     * @var list<string>
     */
    protected $with = [
        'uavatar',
        'competencies',
        'improvements',
        'resources',
        'participation'
    ];

    /**
     * Get the identifier that will be stored in the subject claim of the JWT.
     *
     * @return mixed
     */
    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    /**
     * Return a key value array, containing any custom claims to be added to the JWT.
     *
     * @return array
     */
    public function getJWTCustomClaims()
    {
        return [];
    }

    /*
     * Register the media collections.
     *
     * @return void
     */
    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('avatars')
            ->singleFile()
            ->registerMediaConversions(function (Media $media) {
                $this->registerThumbnailConversions($this->allowedConversions($this, 'avatars'));
            });
    }

    /**
     * Get the slug options for the user.
     *
     * @return \Spatie\Sluggable\SlugOptions
     */
    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom(['name', 'lastname'])
            ->saveSlugsTo('slug')
            ->doNotGenerateSlugsOnUpdate();
    }

    // Attributes

    protected function isOnline(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->last_seen_at?->isAfter(now()->subMinutes(5)) ?? false,
        );
    }

    protected function shortname(): Attribute
    {
        return Attribute::make(
            get: fn () => collect([$this->name, $this->lastname])->filter()->implode(' '),
        );
    }

    protected function fullname(): Attribute
    {
        return Attribute::make(
            get: fn () => collect([$this->name, $this->patronymic, $this->lastname])->filter()->implode(' '),
        );
    }

    protected function age(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->birthday?->age,
        );
    }

    protected function location(): Attribute
    {
        return Attribute::make(
            get: fn () => collect([$this->city, $this->region])->filter()->implode(', '),
        );
    }

    // Scopes

    /**
     * Scope to search by full name (name, lastname, patronymic) with multiple terms.
     * @param Builder $query
     * @param string $search
     * @return Builder
     */
    public function scopeSearchByName(Builder $query, string $search): Builder
    {
        $terms = explode(' ', trim($search));
        $terms = array_filter($terms); // remove empty

        foreach ($terms as $term) {
            $query->where(function (Builder $q) use ($term) {
                $q->where($this->table . '.name', 'ILIKE', '%' . $term . '%')
                    ->orWhere($this->table . '.lastname', 'ILIKE', '%' . $term . '%')
                    ->orWhere($this->table . '.patronymic', 'ILIKE', '%' . $term . '%');
            });
        }

        return $query;
    }

    /**
     * @param Builder $query
     * @param int $min
     * @param int $max
     * @return Builder
     */
    public function scopeFilterByAge($query, int $min, int $max): Builder
    {
        $maxBirthDate = now()->subYears($min);
        $minBirthDate = now()->subYears($max + 1);

        return $query
            ->where($this->table . '.birthday', '<=', $maxBirthDate)
            ->where($this->table . '.birthday', '>', $minBirthDate);
    }

    /**
     * @param Builder $query
     * @param string $status
     * @return Builder
     */
    public function scopeFilterByStatus(Builder $query, string $status): Builder
    {
        return $query->where($this->table . '.status', $status);
    }

    /**
     * @param Builder $query
     * @param string $city
     * @return Builder
     */
    public function scopeFilterByCity(Builder $query, string $city): Builder
    {
        return $query->where($this->table . '.city', 'ILIKE', '%' . trim($city) . '%');
    }

    // Relationships

    public function uavatar(): BelongsTo
    {
        return $this
            ->belongsTo(Media::class, 'id', 'model_id')
            ->where('model_type', '=', User::class)
            ->where('collection_name', '=', 'avatars');
    }

    public function resources(): MorphToMany
    {
        return $this->morphToMany(
            ResourceDictionary::class,
            'resourceable',
            'resourceable',
            'resourceable_id',
            'resource_id'
        )->using(Resourceable::class);
    }

    public function participation(): MorphToMany
    {
        return $this->morphToMany(
            ParticipationDictionary::class,
            'participationable',
            'participationable',
            'participationable_id',
            'participation_id'
        )->using(Participationable::class);
    }

    public function competencies(): BelongsToMany
    {
        return $this->belongsToMany(UserCompetencyDictionary::class, 'user_competencies', 'user_id', 'competency_id');
    }

    public function improvements(): BelongsToMany
    {
        return $this->belongsToMany(UserImprovementDictionary::class, 'user_improvements', 'user_id', 'improvement_id');
    }

    public function projects(): HasMany
    {
        return $this->hasMany(Project::class, 'author_id');
    }

    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class, 'author_id');
    }
}
