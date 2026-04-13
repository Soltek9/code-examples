<?php

namespace App\Queries\User;

use Illuminate\Contracts\Pagination\CursorPaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use App\Contracts\PerformsQueries;
use App\Models\User;
use App\Traits\OrdersResults;
use App\Traits\PaginatesResults;

class UserIndexQuery implements PerformsQueries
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
            $request->input('status'),
            fn($query, $status) => $query->filterByStatus($status)
        );

        $query->when(
            $request->input('age_from') || $request->input('age_to'),
            function ($query) use ($request) {
                $from = (int) $request->input('age_from', User::AGE_FROM_DEFAULT);
                $to = (int) $request->input('age_to', User::AGE_TO_DEFAULT);

                if ($to < $from) {
                    [$from, $to] = [$to, $from];
                }

                $query->filterByAge($from, $to);
            }
        );

        $query->when(
            $request->input('city'),
            fn($query, $city) => $query->filterByCity($city)
        );

        $this->addOrderBy($query, $request);

        return $query->cursorPaginate($this->itemsPerPage($request));
    }

    public function allowedSortOrders(): array
    {
        return [
            'created_at' => 'users.created_at',
        ];
    }

    protected function defaultSort(): string
    {
        return 'created_at';
    }

    protected function defaultSortDirection(): string
    {
        return 'desc';
    }

    protected function baseQuery(Request $request): Builder
    {
        $query = User::query();

        $query->when(
            auth()->id(),
            fn($query, $userId) => $query->whereNot('users.id', $userId)
        );

        return $query;
    }
}
