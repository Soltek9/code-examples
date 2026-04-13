<?php

namespace App\DTO\User;

use Illuminate\Http\Request;
use App\DTO\BaseDTO;

class TelegramUserDTO extends BaseDTO
{
    public function __construct(
        public readonly int $telegram_id,
        public readonly ?string $telegram_username,
    ) {}

    public static function fromRequest(Request $request): static
    {
        return self::from([
            'telegram_id' => $request->telegram_id,
            'telegram_username' => $request->telegram_username,
        ]);
    }
}
