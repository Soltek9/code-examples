<?php

namespace App\Models\Dictionaries;

use Illuminate\Database\Eloquent\Relations\MorphToMany;
use App\Models\Pivots\Resourceable;
use App\Models\Dictionary;
use App\Models\User;

class ParticipationDictionary extends Dictionary
{
    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'participations_dictionary';

    /**
     * Get all of the users that are assigned this Participation.
     */
    public function users(): MorphToMany
    {
        return $this->morphedByMany(
            User::class,
            'participationable',
            'participationable',
            'participation_id',
            'participationable_id'
        )->using(Participationable::class);
    }
}
