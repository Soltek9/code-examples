<?php

namespace App\Models\Dictionaries;

use Illuminate\Database\Eloquent\Relations\MorphToMany;
use App\Models\Pivots\Resourceable;
use App\Models\Dictionary;
use App\Models\User;

class ResourceDictionary extends Dictionary
{
    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'resources_dictionary';

    /**
     * Get all of the users that are assigned this Resource.
     */
    public function users(): MorphToMany
    {
        return $this->morphedByMany(
            User::class,
            'resourceable',
            'resourceable',
            'resource_id',
            'resourceable_id'
        )->using(Resourceable::class);
    }
}
