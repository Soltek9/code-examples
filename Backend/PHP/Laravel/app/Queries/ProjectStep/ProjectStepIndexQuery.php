<?php

namespace App\Queries\ProjectStep;

use Illuminate\Contracts\Pagination\CursorPaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use App\Contracts\SortsResults;
use App\Contracts\PerformsQueries;
use App\Models\ProjectStep;
use App\Traits\OrdersResults;
use App\Traits\PaginatesResults;

class ProjectStepIndexQuery implements PerformsQueries, SortsResults
{
    use PaginatesResults, OrdersResults;

    public function execute(Request $request, ...$options): CursorPaginator
    {
        $query = $this->baseQuery($request);

        $query->when(
            $request->input('status'),
            fn($query, $status) => $query->where('project_steps.status', $status)
        );

        $this->addOrderBy($query, $request);

        return $query->cursorPaginate($this->itemsPerPage($request));
    }

    public function allowedSortOrders(): array
    {
        return [
            'started_at' => 'project_steps.started_at',
            'finished_at' => 'project_steps.finished_at'
        ];
    }

    protected function defaultSort(): string
    {
        return 'started_at';
    }

    protected function defaultSortDirection(): string
    {
        return 'asc';
    }

    protected function baseQuery(Request $request): Builder
    {
        $query = ProjectStep::query();

        $query->when(
            $request->route('project')?->id,
            fn($query, $projectId) => $query->where('project_steps.project_id', $projectId)
        );

        return $query;
    }
}
