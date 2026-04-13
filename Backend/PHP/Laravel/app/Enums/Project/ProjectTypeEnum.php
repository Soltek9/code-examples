<?php

namespace App\Enums\Project;

enum ProjectTypeEnum: string
{
    case ONE_TIME = 'one_time';
    case CYCLICAL = 'cyclical';


    public function label(): string
    {
        return match($this) {
            self::ONE_TIME => 'One-time',
            self::CYCLICAL => 'Cyclical',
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
