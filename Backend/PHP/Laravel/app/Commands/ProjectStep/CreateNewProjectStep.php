<?php

namespace App\Commands\ProjectStep;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Contracts\Commands\CreatedFromRequest;
use App\Enums\ProjectStepStatusEnum;
use App\Models\Project;
use App\Models\ProjectStep;
use App\Models\User;

class CreateNewProjectStep implements CreatedFromRequest
{
    /**
     * @param Project $project
     * @param array $attributes
     * @param User|null $responsibleUser
     * @param string|null $status
     */
    public function __construct(
        protected readonly Project $project,
        protected readonly array $attributes,
        protected readonly ?User $responsibleUser = null,
        protected readonly ?string $status = null
    )
    {}

    public function perform(): ProjectStep
    {
        return $this->createProjectStep();
    }

    private function createProjectStep(): ProjectStep
    {
        $step = new ProjectStep;

        DB::transaction(function() use ($step) {                   
            $step->status = $this->status ?? ProjectStepStatusEnum::DRAFT->value;

            $user = $this->responsibleUser ?? auth()->user();

            $step->user()->associate($user);
            $step->project()->associate($this->project);

            $step->fill($this->attributes)->save();
        });

        return $step;
    }

    public static function fromRequest(Request $request): static
    {
        $attributes = $request->only([
            'name',
            'description',
            'started_at',
            'finished_at'
        ]);

        return new static(
            $request->route('project'),
            $attributes,
            User::find($request->input('user_id')),
            $request->input('status')
        );
    }
}
