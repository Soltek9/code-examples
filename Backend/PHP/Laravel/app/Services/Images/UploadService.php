<?php

namespace App\Services\Images;

use Illuminate\Http\UploadedFile;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;
use App\Models\User;

/*
* Uploads images to the media library
*
* @param HasMedia $resource
* @param UploadedFile $file
* @param string $collection
* @return Media
*/
class UploadService
{
    public function uploadByFile(
        HasMedia     $entity,
        User         $uploadedByUser,
        UploadedFile $file,
        string       $collection = 'default'
    ): Media
    {
        return $entity
            ->addMediaFromRequest('image')
            ->withCustomProperties([
                'user_id' => $uploadedByUser->id,
                'hash' => md5_file($file->getPathname())
            ])
            ->toMediaCollection($collection);
    }

    public function destroyCollection(HasMedia $entity, string $collection): HasMedia
    {
        return $entity->clearMediaCollection($collection);
    }
}
