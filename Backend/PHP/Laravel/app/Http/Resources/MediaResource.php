<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Traits\Media\RespondsWithMedia;
use Arr;

class MediaResource extends JsonResource
{
    use RespondsWithMedia;

    public function toArray($request)
    {
        $thumbnails = $this->thumbnails($this->model, $this->collection_name);

        return [
            'id' => $this->id,
            'success' => 1,
            'file' => [
                'url' => Arr::get($thumbnails, 'source'),
                'sizes' => $thumbnails
            ]
        ];
    }
}
