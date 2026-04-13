<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\User\UserResource;

class TelegramUserResourse extends JsonResource
{
    public function toArray($request): array
    {
        $user = (new UserResource($this->user))->toArray($request);
        $user['telegram_name'] = $this->telegram_username;

        return $user;
    }
}
