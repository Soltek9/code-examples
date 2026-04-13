<?php

namespace App\DTO\User;

use Spatie\LaravelData\Data;
use Spatie\LaravelData\Optional;
use App\Models\User;

class TelegramUserData extends Data
{
    public function __construct(
        public readonly string $telegram_id,
        public readonly string $telegram_username,
        public readonly User|Optional|null $user,
    ) {}
}
