<?php

namespace App\Commands\User;

use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Spatie\MediaLibrary\MediaCollections\Models\Media;
use App\Contracts\Commands\CreatedFromRequest;
use App\Contracts\Commands\PerformsCommand;
use App\Services\Images\UploadService;
use App\Models\User;

class UploadAvatar implements CreatedFromRequest, PerformsCommand
{
    const MEDIA_COLLECTION = 'avatars';

    /**
     * @param UploadService $uploadService
     * @param User $user
     * @param UploadedFile $file
     */
    public function __construct(
        protected readonly UploadService $uploadService,
        protected readonly User $user,
        protected readonly UploadedFile $file
    )
    {}

    /**
     * @param Request $request
     * @return static
     */
    public static function fromRequest(Request $request): static
    {
        return new static(
            app(UploadService::class),
            $request->user(),
            $request->file('image')
        );
    }

    /**
     * @return Media
     */
    public function perform(): Media
    {
        $avatar = $this->uploadService->uploadByFile(
            $this->user,
            $this->user,
            $this->file,
            static::MEDIA_COLLECTION
        );

        return $avatar;
    }
}
