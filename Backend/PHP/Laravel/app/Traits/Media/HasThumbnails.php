<?php

namespace App\Traits\Media;

use Spatie\MediaLibrary\HasMedia;

trait HasThumbnails
{
    /**
     * Register the media conversions.
     *
     * @return void
     */
    protected function registerThumbnailConversions(array $thumbnailConfig): void
    {
        foreach ($thumbnailConfig as $thumbnailName => $dimensions) {
            $this->addMediaConversion($thumbnailName)
                ->width($dimensions['width'])
                ->height($dimensions['height']);
        }
    }

    /**
     * Get configuration for allowed conversions
     *
     * @params HasMedia $resource, string $collection name
     * @return array
     */
    protected function allowedConversions(HasMedia $resource, string $collection): array
    {
        return $resource->getMedia($collection)->first()->getConversions();
    }
}
