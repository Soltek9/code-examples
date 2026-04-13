<?php

namespace App\Queries\Dictionaries;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use App\Models\Dictionaries\ResourceDictionary;

class ResourceDictionaryIndexQuery extends DictionaryIndexQuery
{
    protected function baseQuery(Request $request): Builder
    {
        return ResourceDictionary::query();
    }
}
