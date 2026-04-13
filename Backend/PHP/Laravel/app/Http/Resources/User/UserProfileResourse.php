<?php

namespace App\Http\Resources\User;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\DictionaryResource;
use Carbon\Carbon;

class UserProfileResourse extends JsonResource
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
            'email' => $this->email,
            'name' => $this->name,
            'lastname' => $this->lastname,
            'patronymic' => $this->patronymic,
            'shortname' => $this->shortname,
            'fullname' => $this->fullname,
            'status' => $this->status,
            'slogan' => $this->slogan,
            'birthday' => $this->birthday,
            'age' => $this->age,
            'education' => $this->education,
            'work' => $this->work,
            'website' => $this->website,
            'address' => $this->address,
            'city' => $this->city,
            'region' => $this->region,
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
            'avatar' => null,
            'promo_description' => $this->promo_description,
            'about' => $this->about,
            'is_online' => $this->is_online,
            'last_seen_at' => $this->last_seen_at,
            'counters' => [
                'projects' => 0,
                'teams' => 0,
                'comments' => 0,
                'subscriptions' => 0,
                'subscribers' => 0
            ],
            'competencies' => DictionaryResource::collection($this->whenLoaded('competencies')),
            'improvements' => DictionaryResource::collection($this->whenLoaded('improvements')),
            'resources' => DictionaryResource::collection($this->whenLoaded('resources')),
            'participation' => DictionaryResource::collection($this->whenLoaded('participation')),
            'meta' => $this->meta,
        ];
    }
}
