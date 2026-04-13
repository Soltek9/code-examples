<?php

namespace App\Commands\User;

use App\Http\Requests\User\RestoreUserRequest;
use App\Models\User;

class RestoreUser
{
    /**
     * @param User $user
     */
    public function __construct(protected readonly User $user)
    {}

    public function perform(): User
    {
        $this->user->restore();
        return $this->user;
    }

    public static function fromRequest(RestoreUserRequest $request): static
    {
        return new static($request->user);
    }
}
