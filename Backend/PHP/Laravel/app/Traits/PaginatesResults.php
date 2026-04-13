<?php

namespace App\Traits;

use Illuminate\Http\Request;

trait PaginatesResults
{
    public function itemsPerPage(Request $request): int
    {
        $maxItemsPerPage = config('pagination_limits.default.max_items_per_page');
        $defaultItemsPerPage = config('pagination_limits.default.items_per_page');

        if (method_exists($this, 'maxItemsPerPage')) {
            $maxItemsPerPage = $this->maxItemsPerPage();
        }

        if (method_exists($this, 'defaultItemsPerPage')) {
            $defaultItemsPerPage = $this->defaultItemsPerPage();
        }

        $itemsPerPage = $request->input('limit');
        if (!$itemsPerPage || $itemsPerPage > $maxItemsPerPage) {
            $itemsPerPage = $defaultItemsPerPage;
        }

        return $itemsPerPage;
    }
}
