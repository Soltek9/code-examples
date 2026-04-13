<?php

namespace App\Commands\User;

use Illuminate\Http\Request;
use App\Contracts\Commands\CreatedFromRequest;
use App\Models\User;

class DeleteUser implements CreatedFromRequest
{
    /**
     * @param User $user
     */
    public function __construct(protected readonly User $user)
    {}

    public function perform()
    {
        $this->user->delete();
    }

    public static function fromRequest(Request $request): static
    {
        return new static($request->route('user'));
    }
}
