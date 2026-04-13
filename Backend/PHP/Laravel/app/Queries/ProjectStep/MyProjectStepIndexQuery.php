<?php

namespace App\Queries\ProjectStep;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use App\Models\ProjectStep;

class MyProjectStepIndexQuery extends ProjectStepIndexQuery
{
    protected function baseQuery(Request $request): Builder
    {
        $query = ProjectStep::query()->with('project')->without('user');

        $query->when(
            auth()->id(),
            fn($query, $userId) => $query->where('project_steps.user_id', $userId)
        );

        return $query;
    }
}
