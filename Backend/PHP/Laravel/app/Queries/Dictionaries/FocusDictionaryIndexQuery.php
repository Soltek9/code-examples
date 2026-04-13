<?php

namespace App\Queries\Dictionaries;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use App\Models\Dictionaries\FocusDictionary;

class FocusDictionaryIndexQuery extends DictionaryIndexQuery
{
    protected function baseQuery(Request $request): Builder
    {
        return FocusDictionary::query();
    }
}
