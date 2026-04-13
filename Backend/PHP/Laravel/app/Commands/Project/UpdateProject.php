<?php

namespace App\Commands\Project;

use Illuminate\Http\Request;
use App\Contracts\Commands\CreatedFromRequest;
use App\Contracts\Commands\PerformsCommand;
use App\Models\Project;

class UpdateProject implements CreatedFromRequest, PerformsCommand
{
    /**
     * @param Project $project
     * @param array $attributes
     * @param string|null $publishedAt
     */
    public function __construct(
        protected readonly Project $project,
        protected readonly array $attributes,
        protected readonly ?string $publishedAt = null
    )
    {}

    /**
     * @return Project
     */
    public function perform(): Project
    {
        if ($this->publishedAt !== null) {
            $this->project->published_at = now();
        }

        $this->project->fill($this->attributes)->save();

        return $this->project->refresh();
    }

    /**
     * @param Request $request
     * @return static
     */
    public static function fromRequest(Request $request): static
    {
        $attributes = $request->only([
            'name',
            'type',
            'stage',
            'status',
            'website',
            'address',
            'city',
            'region',
            'latitude',
            'longitude',
            'description',
            'env_factor',
            'expected_result',
            'initial_state',
            'necessary_actions',
            'implementation',
            'meta',
        ]);

        return new static(
            $request->route('project'),
            $attributes, 
            $request->input('published_at')
        );
    }
}
