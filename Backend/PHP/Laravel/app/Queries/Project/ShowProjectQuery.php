<?php

namespace App\Queries\Project;

use Illuminate\Http\Request;
use App\Contracts\PerformsQueries;
use App\Models\Project;

class ShowProjectQuery implements PerformsQueries
{
    public function execute(Request $request, ...$options): Project
    {
        $idOrSlug = $request->project;
        $key = is_numeric($idOrSlug) ? 'id' : 'slug';

        return Project::with('author')->where("projects.$key", $idOrSlug)->firstOrFail();
    }
}
