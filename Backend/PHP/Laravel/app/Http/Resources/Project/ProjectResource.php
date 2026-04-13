<?php

namespace App\Http\Resources\Project;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\User\UserShortResource;
use App\Traits\Media\RespondsWithMedia;

class ProjectResource extends JsonResource
{
    use RespondsWithMedia;

    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'type' => $this->type,
            'slug' => $this->slug,
            'stage' => $this->stage,
            'status' => $this->status,
            'website' => $this->website,
            'address' => $this->address,
            'city' => $this->city,
            'region' => $this->region,
            'location' => $this->location,
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
            'image' => null,
            'image_gallery' => null,
            'author' => new UserShortResource($this->whenLoaded('author')),
            'published_at' => $this->published_at,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            'about' => [
                'description' => $this->description,
                'env_factor' => $this->env_factor,
                'expected_result' => $this->expected_result,
                'initial_state' => $this->initial_state,
                'necessary_actions' => $this->necessary_actions,
                'implementation' => $this->implementation,
            ],
            'counters' => [
                'likes' => 0,
                'views' => 0,
                'members' => 0,
                'subscribers' => 0,
                'comments' => 0,
            ],
        ];
    }
}
