<?php

namespace App\Commands\ProjectStep;

use App\Http\Requests\ProjectStep\RestoreProjectStepRequest;
use App\Models\ProjectStep;

class RestoreProjectStep
{
    /**
     * @param ProjectStep $step
     */
    public function __construct(protected readonly ProjectStep $step)
    {}

    public function perform(): ProjectStep
    {
        $this->step->restore();
        return $this->step;
    }

    public static function fromRequest(RestoreProjectStepRequest $request): static
    {
        return new static($request->step);
    }
}
