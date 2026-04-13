<?php

namespace App\Commands\ProjectStep;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Contracts\Commands\CreatedFromRequest;
use App\Contracts\Commands\PerformsCommand;
use App\Models\ProjectStep;
use App\Models\User;

class UpdateProjectStep implements CreatedFromRequest, PerformsCommand
{
    /**
     * @param ProjectStep $step
     * @param array $attributes
     * @param User|null $responsibleUser
     */
    public function __construct(
        protected readonly ProjectStep $step,
        protected readonly array $attributes,
        protected readonly ?User $responsibleUser = null
    )
    {}

    /**
     * @return ProjectStep
     */
    public function perform(): ProjectStep
    {
        DB::transaction(function () {
            if ($this->responsibleUser) {
                $this->step->user()->associate($this->responsibleUser);
            }

            $this->step->fill($this->attributes)->save();
        });

        return $this->step->refresh();
    }

    /**
     * @param Request $request
     * @return static
     */
    public static function fromRequest(Request $request): static
    {
        $attributes = $request->only([
            'name',
            'status',
            'description',
            'started_at',
            'finished_at',
        ]);

        return new static(
            $request->route('step'),
            $attributes,
            (!empty($request->input('user_id'))) ? User::findOrFail($request->input('user_id')) : null
        );
    }
}
