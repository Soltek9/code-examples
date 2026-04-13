<?php

namespace App\Models\Dictionaries;

use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use App\Models\Dictionary;
use App\Models\User;

class UserImprovementDictionary extends Dictionary
{
    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'user_improvements_dictionary';

    // Relationships

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'user_improvements', 'improvement_id', 'user_id');
    }
}
