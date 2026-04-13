<?php

namespace App\Models\Pivots;

use Illuminate\Database\Eloquent\Relations\MorphPivot;
use App\Models\Dictionaries\FocusDictionary;

class Focusable extends MorphPivot
{
    protected $table = 'focusable';

    public function participation()
    {
        return $this->belongsTo(FocusDictionary::class, 'focus_id');
    }
}
