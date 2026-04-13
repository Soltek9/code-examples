<?php

namespace App\DTO\Project;

use Spatie\LaravelData\Data;
use App\Enums\Project\ProjectStageEnum;

class ProjectData extends Data
{
    public function __construct(
        public readonly string $name,
        public readonly ?int $stage = ProjectStageEnum::IDEA->value,
        public readonly string $description,
        public readonly string $env_factor,
        public readonly string $expected_result,
        public readonly string $initial_state,
        public readonly string $necessary_actions,
        public readonly string $implementation,
    ) {}
}
