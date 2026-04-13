<?php

namespace App\Traits\Media;

use Spatie\MediaLibrary\HasMedia;
use App\Traits\Media\HasThumbnails;

trait RespondsWithMedia
{
    use HasThumbnails;

    protected function thumbnails(HasMedia $resource, string $collection): array
    {
        $thumbnailNames = [
            ...array_keys($this->allowedConversions($resource, $collection)),
            ...['source']
        ];

        $thumbnails = collect($thumbnailNames)
            ->flatMap(
                fn(string $thumbnail) => [
                    $thumbnail => $this->getThumbnailUrl($resource, $collection, $thumbnail)
                ]
            );

        return $thumbnails->toArray();
    }

    protected function imageResource(string $collection): array|null
    {
        return $this->getFirstMedia($collection)
            ? [
                'id' => $this->getFirstMedia($collection)->id,
                'sizes' => $this->thumbnails($this->resource, $collection)
            ]
            : null;
    }

    protected function getThumbnailUrl(HasMedia $resource, string $collection, string $thumbnail): string|null
    {
        $url = $resource->getFirstMediaUrl($collection, $thumbnail);

        return $url !== '' ? $url : null;
    }
}
