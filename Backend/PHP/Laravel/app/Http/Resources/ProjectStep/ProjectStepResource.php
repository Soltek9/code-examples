<?php

namespace App\Http\Resources\ProjectStep;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\User\UserShortResource;

class ProjectStepResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'project_id' => $this->project_id,
            'user' => new UserShortResource($this->whenLoaded('user')),
            'name' => $this->name,
            'status' => $this->status,
            'description' => $this->description,
            'started_at' => $this->started_at,
            'finished_at' => $this->finished_at,
        ];
    }
}
