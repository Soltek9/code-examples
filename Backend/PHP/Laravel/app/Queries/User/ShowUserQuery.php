<?php

namespace App\Queries\User;

use Illuminate\Http\Request;
use App\Contracts\PerformsQueries;
use App\Models\User;

class ShowUserQuery implements PerformsQueries
{
    public function execute(Request $request, ...$options): User
    {
        $idOrSlug = $request->user;
        $key = is_numeric($idOrSlug) ? 'id' : 'slug';
        
        return User::query()->where("users.$key", $idOrSlug)->firstOrFail();
    }
}
