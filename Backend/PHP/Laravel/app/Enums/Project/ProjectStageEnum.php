<?php

namespace App\Enums\Project;

enum ProjectStageEnum: int
{
    case IDEA = 1;
    case PLANNING = 2;
    case IMPLEMENTATION = 3;
    case TESTING = 4;
    case COMPLETED = 5;

    public function label(): string
    {
        return match($this) {
            self::IDEA => 'Idea',
            self::PLANNING => 'Planning',
            self::IMPLEMENTATION => 'Implementation',
            self::TESTING => 'Testing',
            self::COMPLETED => 'Completed',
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
