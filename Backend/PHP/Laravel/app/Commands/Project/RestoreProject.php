<?php

namespace App\Commands\Project;

use App\Http\Requests\Project\RestoreProjectRequest;
use App\Models\Project;

class RestoreProject
{
    /**
     * @param Project $project
     */
    public function __construct(protected readonly Project $project)
    {}

    public function perform(): Project
    {
        $this->project->restore();
        return $this->project;
    }

    public static function fromRequest(RestoreProjectRequest $request): static
    {
        return new static($request->project);
    }
}
