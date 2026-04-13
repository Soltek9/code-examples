<?php

namespace App\DTO\User;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\DTO\BaseDTO;

class UserRegisterDTO extends BaseDTO
{
    /**
     * @param string $name
     * @param string|null $lastname
     * @param string $email
     * @param string $password
     */
    public function __construct(
        public readonly string $name,
        public readonly ?string $lastname = null,
        public readonly string $email,
        public readonly string $password
    ) {}

    public static function fromRequest(Request $request): static
    {
        return self::from([
            'name' => $request->input('name'),
            'lastname' => $request->input('lastname'),
            'email' => $request->input('login'),
            'password' => Hash::make($request->input('password')),
        ]);
    }
}
