<?php

namespace App\MediaLibrary;

use Spatie\MediaLibrary\Support\PathGenerator\DefaultPathGenerator;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

class UploadedImagesPathGenerator extends DefaultPathGenerator
{
    /**
     * @param Media $media
     * @return string
     */
    protected function getBasePath(Media $media): string
    {
        $prefix = config('media-library.prefix', '');
        $collection = $media->collection_name ?? 'unknown';
        $path = "$collection/{$media->getKey()}";

        return ($prefix !== '' ? "$prefix/$path" : $path);
    }
}
