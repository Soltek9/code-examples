<?php

namespace App\Commands\Project;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Contracts\Commands\CreatedFromRequest;
use App\Enums\Project\ProjectStageEnum;
use App\Enums\Project\ProjectStatusEnum;
use App\Models\Project;

class CreateNewProject implements CreatedFromRequest
{
    /**
     * @param array $attributes
     * @param string|null $stage
     */
    public function __construct(
        protected readonly array $attributes,
        protected readonly ?string $stage = null
    )
    {}

    public function perform(): Project
    {
        return $this->createProject();
    }

    private function createProject(): Project
    {
        $project = new Project;

        DB::transaction(function() use ($project) {
            $project->stage = $this->stage ?? ProjectStageEnum::IDEA->value;
            $project->status = ProjectStatusEnum::DRAFT->value;

            $user = auth()->user();
            $project->author()->associate($user);

            $project->fill($this->attributes)->save();
        });

        return $project;
    }

    public static function fromRequest(Request $request): static
    {
        $attributes = $request->only([
            'name',
            'type',
            'region',
            'description',
            'env_factor',
            'expected_result',
            'initial_state',
            'necessary_actions',
            'implementation'
        ]);

        return new static($attributes, $request->input('stage'));
    }
}
