<?php

namespace App\Queries\Project;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use App\Models\Project;

class MyProjectIndexQuery extends ProjectIndexQuery
{
    protected function baseQuery(Request $request): Builder
    {
        return Project::query()->byAuthor($request->user()->id);
    }
}
