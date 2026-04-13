<?php

namespace App\Enums;

enum UserStatusEnum: string
{
    case LOOKING_PROJECT = 'looking_project';
    case OPEN_TO_OFFERS = 'open_to_offers';
    case BUSY = 'busy';

    public function label(): string
    {
        return match($this) {
            self::LOOKING_PROJECT => 'Looking for a project',
            self::OPEN_TO_OFFERS => 'Open to offers',
            self::BUSY => 'Busy',
        };
    }

    /**
     * Get all values ​​of enum.
     *
     * @return array<int, string>
     */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
