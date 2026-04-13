<?php

namespace App\Queries\Project;

use Illuminate\Contracts\Pagination\CursorPaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use App\Contracts\SortsResults;
use App\Contracts\PerformsQueries;
use App\Enums\Project\ProjectStatusEnum;
use App\Models\Project;
use App\Traits\OrdersResults;
use App\Traits\PaginatesResults;

class ProjectIndexQuery implements PerformsQueries, SortsResults
{
    use PaginatesResults, OrdersResults;

    public function execute(Request $request, ...$options): CursorPaginator
    {
        $query = $this->baseQuery($request);

        $query->when(
            $request->input('query'),
            fn($query, $search) => $query->searchByName($search)
        );

        $query->when(
            $request->input('type'),
            fn($query, $type) => $query->filterByType($type)
        );

        $query->when(
            $request->input('stage'),
            fn($query, $type) => $query->filterByStage($type)
        );

        $this->addOrderBy($query, $request);

        return $query->cursorPaginate($this->itemsPerPage($request));
    }

    public function allowedSortOrders(): array
    {
        return [
            'published_at' => 'projects.published_at',
        ];
    }

    protected function defaultSort(): string
    {
        return 'published_at';
    }

    protected function defaultSortDirection(): string
    {
        return 'desc';
    }

    protected function baseQuery(Request $request): Builder
    {
        return Project::query()->published();
    }
}
