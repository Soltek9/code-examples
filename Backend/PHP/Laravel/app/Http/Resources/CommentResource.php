<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\User\UserShortResource;
use App\Models\Comment;

class CommentResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'parent_id' => $this->parent_id,
            'author' => new UserShortResource($this->author),
            'type' => $this->type,
            'text' => $this->comment,
            'published_at' => $this->created_at,
            'edited_at' => $this->updated_at,
            'edited' => $this->edited,
            'counters' => [
                'children' => $this->children_count ?? 0,
                'likes' => 0,
                'dislikes' => 0,
            ],
            'children' => static::collection($this->whenLoaded('children')),
            // 'pinned' => (bool) $this->pinned_comment // TODO: pinned comments
        ];
    }
}
