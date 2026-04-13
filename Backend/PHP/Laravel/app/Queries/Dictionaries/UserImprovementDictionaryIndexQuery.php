<?php

namespace App\Queries\Dictionaries;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use App\Models\Dictionaries\UserImprovementDictionary;
use DB;

class UserImprovementDictionaryIndexQuery extends DictionaryIndexQuery
{
    protected function baseQuery(Request $request): Builder
    {
        return UserImprovementDictionary::query();
    }
}
