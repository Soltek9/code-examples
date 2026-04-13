<?php

namespace App\Http\Resources\User;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\DictionaryResource;
use Carbon\Carbon;

class UserShortResource extends JsonResource
{
    public function toArray($request): array
    {
        if ($this->trashed()) {
            return [
                'id' => null,
                'name' => 'Removed user',
                'deleted' => true,
                'created_at' => $this->created_at,
                'updated_at' => $this->updated_at,
                'deleted_at' => $this->deleted_at,
            ];
        }

        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'shortname' => $this->shortname,
            'fullname' => $this->fullname,
            'status' => $this->status,
            'age' => $this->age,
            'address' => $this->address,
            'location' => $this->location,
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
            'avatar' => null,
            'website' => $this->website,
            'is_online' => $this->is_online,
            'last_seen_at' => $this->last_seen_at,
            'competencies' => DictionaryResource::collection($this->whenLoaded('competencies')),
            'improvements' => DictionaryResource::collection($this->whenLoaded('improvements')),
            'resources' => DictionaryResource::collection($this->whenLoaded('resources')),
            'participation' => DictionaryResource::collection($this->whenLoaded('participation')),
        ];
    }
}
