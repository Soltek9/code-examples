<?php

namespace App\Queries\Dictionaries;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use App\Models\Dictionaries\ParticipationDictionary;

class ParticipationDictionaryIndexQuery extends DictionaryIndexQuery
{
    protected function baseQuery(Request $request): Builder
    {
        return ParticipationDictionary::query();
    }
}
