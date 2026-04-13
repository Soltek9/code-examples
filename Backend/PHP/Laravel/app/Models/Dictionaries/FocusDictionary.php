<?php

namespace App\Models\Dictionaries;

use Illuminate\Database\Eloquent\Relations\MorphToMany;
use App\Models\Pivots\Focusable;
use App\Models\Dictionary;
use App\Models\Project;

class FocusDictionary extends Dictionary
{
    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'focuses_dictionary';

    /**
     * Get all of the projects that are assigned this Resource.
     */
    public function projects(): MorphToMany
    {
        return $this->morphedByMany(
            Project::class,
            'focusable',
            'focusable',
            'focus_id',
            'focusable_id'
        )->using(Focusable::class);
    }
}
