<?php

namespace App\Queries\Dictionaries;

use Illuminate\Http\Request;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use App\Contracts\PerformsQueries;

abstract class DictionaryIndexQuery implements PerformsQueries
{
    public function execute(Request $request, ...$options): Collection
    {
        $query = $this->baseQuery($request);

        return $query->get();
    }

    /**
     * An abstract method that must be implemented
     */
    abstract protected function baseQuery(Request $request): Builder;
}
