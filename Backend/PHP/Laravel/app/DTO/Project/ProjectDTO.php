<?php

namespace App\DTO\Project;

use Illuminate\Http\Request;
use App\DTO\BaseDTO;
use App\Enums\Project\ProjectStageEnum;

class ProjectDTO extends BaseDTO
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

    public static function fromRequest(Request $request): static
    {
        return self::from([
            'author_id' => $request->user()->id,
            'name' => $request->name,
            'stage' => $request->stage,
            'description' => $request->description,
            'env_factor' => $request->env_factor,
            'expected_result' => $request->expected_result,
            'initial_state' => $request->initial_state,
            'necessary_actions' => $request->necessary_actions,
            'implementation' => $request->implementation,
        ]);
    }
}
