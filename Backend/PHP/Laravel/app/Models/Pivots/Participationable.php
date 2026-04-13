<?php

namespace App\Models\Pivots;

use Illuminate\Database\Eloquent\Relations\MorphPivot;
use App\Models\Dictionaries\ParticipationDictionary;

class Participationable extends MorphPivot
{
    protected $table = 'participationable';

    public function participation()
    {
        return $this->belongsTo(ParticipationDictionary::class, 'participation_id');
    }
}
