<?php

namespace App\Http\Controllers\User;

use Illuminate\Http\JsonResponse;
use App\Commands\User\UploadAvatar;
use App\Http\Requests\User\DestroyAvatarRequest;
use App\Http\Requests\User\UpdateAvatarRequest;
use App\Http\Resources\MediaResource;
use App\Services\Images\UploadService;

class AvatarController
{
    public function store(UpdateAvatarRequest $request): JsonResponse
    {
        return response()->json(new MediaResource(UploadAvatar::fromRequest($request)->perform()));
    }

    public function destroy(
        DestroyAvatarRequest $request,
        UploadService $uploadService
    ): JsonResponse {
        $uploadService->destroyCollection($request->user(), 'avatars');

        return response()->json([], JsonResponse::HTTP_NO_CONTENT);
    }
}
