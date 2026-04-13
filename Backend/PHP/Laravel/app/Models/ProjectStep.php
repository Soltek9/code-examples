<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Enums\ProjectStepStatusEnum;
use App\Traits\BelongsToUser;

class ProjectStep extends Model
{
    use BelongsToUser, HasFactory, SoftDeletes;

    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'project_steps';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'project_id',
        'user_id',
        'name',
        'status',
        'description',
        'started_at',
        'finished_at',
    ];

    /**
     * The attributes that should be cast.
     * 
     * @var list<string>
     */
    protected $casts = [
        'status' => ProjectStepStatusEnum::class, // Laravel automatically converts a string from the database to an Enum
        'active' => 'bool',
        'started_at' => 'datetime',
        'finished_at' => 'datetime',
    ];

    /**
     * The attributes that should be loaded by default.
     *
     * @var list<string>
     */
    protected $with = ['user'];

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }
}
