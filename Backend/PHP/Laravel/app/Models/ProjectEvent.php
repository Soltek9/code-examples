<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;
use App\Models\Project;

class ProjectEvent extends Model
{
    use HasFactory, HasSlug, SoftDeletes;

    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'project_events';

    protected $fillable = [
        'project_id',
        'name',
        'slug',
        'description',
    ];

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()->generateSlugsFrom('name')->saveSlugsTo('slug');
    }

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }
}
