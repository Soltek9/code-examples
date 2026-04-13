<?php

namespace App\Actions\User;

use Illuminate\Support\Facades\Hash;
use App\Actions\User\CreateNewUser;
use App\DTO\User\TelegramUserDTO;
use App\DTO\User\UserRegisterDTO;
use App\Models\TelegramUser;

class CreateTelegramUser
{
    public function __construct(private TelegramUserDTO $telegramUserDTO) {}

    public static function fromDTO(TelegramUserDTO $telegramUserDTO): self
    {
        return new self($telegramUserDTO);
    }

    public function perform(): TelegramUser
    {
        $telegramUser = TelegramUser::firstOrCreate([
            'telegram_id' => $this->telegramUserDTO->telegram_id,
        ], [
            'telegram_id' => $this->telegramUserDTO->telegram_id,
            'telegram_username' => $this->telegramUserDTO->telegram_username,
        ]);

        if (!$telegramUser->user) {
            $userDTO = UserRegisterDTO::from([
                'name' => $this->telegramUserDTO->telegram_username ?? "User_{$this->telegramUserDTO->telegram_id}",
                'lastname' => null,
                'email' => $this->telegramUserDTO->telegram_id . '@telegram.com',
                'password' => Hash::make($this->telegramUserDTO->telegram_id),
            ]);
            $newUser = CreateNewUser::fromDTO($userDTO)->perform();
            $telegramUser->user()->associate($newUser);
            $telegramUser->save();
        }

        return $telegramUser;
    }
}
