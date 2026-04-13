<?php

namespace App\Actions\User;

use Illuminate\Support\Facades\Hash;
use App\DTO\User\UserRegisterDTO;
use App\Models\User;

class CreateNewUser
{
    public function __construct(private UserRegisterDTO $userDTO) {}

    public static function fromDTO(UserRegisterDTO $userDTO): self
    {
        return new self($userDTO);
    }

    /**
     * Create a newly registered user.
     *
     * @return User
     */
    public function perform(): User
    {
        return User::create(array_filter([
            'name' => $this->userDTO->name,
            'lastname' => $this->userDTO->lastname,
            'email' => $this->userDTO->email,
            'password' => $this->userDTO->password,
        ]));
    }
}
