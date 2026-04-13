<?php

namespace App\Commands\Project;

use Illuminate\Http\Request;
use App\Contracts\Commands\CreatedFromRequest;
use App\Models\Project;

class DeleteProject implements CreatedFromRequest
{
    /**
     * @param Project $project
     */
    public function __construct(protected readonly Project $project)
    {}

    public function perform()
    {
        $this->project->delete();
    }

    public static function fromRequest(Request $request): static
    {
        return new static($request->route('project'));
    }
}
