<?php

namespace App\Commands\ProjectStep;

use Illuminate\Http\Request;
use App\Contracts\Commands\CreatedFromRequest;
use App\Models\ProjectStep;

class DeleteProjectStep implements CreatedFromRequest
{
    /**
     * @param ProjectStep $step
     */
    public function __construct(protected readonly ProjectStep $step)
    {}

    public function perform()
    {
        $this->step->delete();
    }

    public static function fromRequest(Request $request): static
    {
        return new static($request->route('step'));
    }
}
