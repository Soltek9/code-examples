<?php

namespace App\Enums\Project;

enum ProjectStatusEnum: string
{
    case DRAFT = 'draft';
    case PUBLISHED = 'published';
    case UNPUBLISHED = 'unpublished';
    case PAUSED = 'paused';
    case CANCELED = 'canceled';
    case CLOSED = 'closed';
    case ARCHIVED = 'archived';

    public function label(): string
    {
        return match($this) {
            self::DRAFT => 'Draft',
            self::PUBLISHED => 'Published',
            self::UNPUBLISHED => 'Unpublished',
            self::PAUSED => 'Paused',
            self::CANCELED => 'Canceled',
            self::CLOSED => 'Closed',
            self::ARCHIVED => 'Archived',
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
