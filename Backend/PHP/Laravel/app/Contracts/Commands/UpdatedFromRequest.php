<?php

namespace App\Contracts\Commands;

use Illuminate\Http\Request;

interface UpdatedFromRequest
{
    public static function fromRequest(Request $request): static;
}
