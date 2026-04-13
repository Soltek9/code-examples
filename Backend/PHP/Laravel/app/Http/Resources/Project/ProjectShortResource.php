<?php

namespace App\Http\Resources\Project;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\User\UserShortResource;

class ProjectShortResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'author_id' => $this->author_id,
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
            'published_at' => $this->published_at,
            'about' => [
                'description' => $this->description,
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
