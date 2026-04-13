<?php

namespace App\Models\Dictionaries;

use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use App\Models\Dictionary;
use App\Models\User;

class UserCompetencyDictionary extends Dictionary
{
    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'user_competencies_dictionary';

    // Relationships

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'user_competencies', 'competency_id', 'user_id');
    }
}
