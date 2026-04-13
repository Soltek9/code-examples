<?php

namespace App\Contracts;

use Illuminate\Http\Request;

interface PerformsQueries
{
    public function execute(Request $request, ...$options);
}
