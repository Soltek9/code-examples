<?php

namespace App\Enums;

enum ProjectStepStatusEnum: string
{
    case DRAFT = 'draft';
    case AWAITING = 'awaiting';
    case IN_PROGRESS = 'in_progress';
    case PAUSED = 'paused';
    case CANCELED = 'canceled';
    case DONE = 'done';

    public function label(): string
    {
        return match($this) {
            self::DRAFT => 'Draft',
            self::AWAITING => 'Awaiting',
            self::IN_PROGRESS => 'In progress',
            self::PAUSED => 'Paused',
            self::CANCELED => 'Canceled',
            self::DONE => 'Done',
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
