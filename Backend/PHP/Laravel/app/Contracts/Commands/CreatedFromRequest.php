<?php

namespace App\Contracts\Commands;

use Illuminate\Http\Request;

interface CreatedFromRequest
{
    public static function fromRequest(Request $request): static;
}
