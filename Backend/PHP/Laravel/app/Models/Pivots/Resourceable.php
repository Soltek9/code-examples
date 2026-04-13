<?php

namespace App\Models\Pivots;

use Illuminate\Database\Eloquent\Relations\MorphPivot;
use App\Models\Dictionaries\ResourceDictionary;

class Resourceable extends MorphPivot
{
    protected $table = 'resourceable';

    public function resource()
    {
        return $this->belongsTo(ResourceDictionary::class, 'resource_id');
    }
}
