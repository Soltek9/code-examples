<?php

namespace App\Http\Resources\ProjectStep;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\ProjectShortResource;

class MyProjectStepResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'project' => new ProjectShortResource($this->whenLoaded('project')),
            'name' => $this->name,
            'status' => $this->status,
            'description' => $this->description,
            'started_at' => $this->started_at,
            'finished_at' => $this->finished_at,
        ];
    }
}
