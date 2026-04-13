<?php

namespace App\Traits;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Arr;

trait OrdersResults
{
    /**
     * @param Builder $query
     * @param Request $request
     * @return void
     */
    public function addOrderBy(Builder $query, Request $request): void
    {
        $sortBy = $this->sortByField($request);
        $sortDirection = $this->sortDirection($request);

        if (in_array($sortBy, array_keys($this->allowedSortOrders()))) {
            $query->orderBy($this->sortOrder($sortBy), $sortDirection);
        }
    }

    /**
     * @return array
     */
    abstract function allowedSortOrders(): array;

    /**
     * @param mixed $sortBy
     * @return mixed
     */
    public function sortOrder(mixed $sortBy): string
    {
        return Arr::get($this->allowedSortOrders(), $sortBy);
    }

    /**
     * @param Request $request
     * @return mixed|string|null
     */
    public function sortByField(Request $request): mixed
    {
        $sortBy = method_exists($this, 'defaultSort') ? $this->defaultSort() : null;
        if (!empty($request->input('sort_by'))) {
            $sortBy = $request->input('sort_by');
        }
        return $sortBy;
    }

    /**
     * @param Request $request
     * @return mixed|string
     */
    public function sortDirection(Request $request): mixed
    {
        $sortDirection = method_exists($this, 'defaultSortDirection') ? $this->defaultSortDirection() : 'desc';
        if (!empty($request->input('sort_direction'))) {
            $sortDirection = $request->input('sort_direction');
        }
        return $sortDirection;
    }
}
