<?php

namespace App\DTO\User;

use Illuminate\Http\Request;
use App\DTO\BaseDTO;

class UserAuthDTO extends BaseDTO
{
    public function __construct(
        public readonly string $email,
        public readonly ?string $password
    ) {}

    public static function fromRequest(Request $request): static
    {
        return self::from([
            'email' => $request->login,
            'password' => $request->password,
        ]);
    }
}
