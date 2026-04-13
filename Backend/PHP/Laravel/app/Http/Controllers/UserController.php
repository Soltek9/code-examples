<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use App\Commands\User\UpdateUser;
use App\Commands\User\DeleteUser;
use App\Commands\User\RestoreUser;
use App\Http\Requests\User\UserIndexRequest;
use App\Http\Requests\User\ShowUserRequest;
use App\Http\Requests\User\UpdateUserRequest;
use App\Http\Requests\User\DeleteUserRequest;
use App\Http\Requests\User\RestoreUserRequest;
use App\Http\Resources\User\UserResource;
use App\Http\Resources\User\UserShortResource;
use App\Queries\User\UserIndexQuery;
use App\Queries\User\ShowUserQuery;
use App\Models\User;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(UserIndexRequest $request, UserIndexQuery $query): JsonResponse
    {
        return response()->json(UserShortResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }

    /**
     * Display the specified resource.
     */
    public function show(ShowUserRequest $request, ShowUserQuery $query): JsonResponse
    {
        return response()->json(new UserResource($query->execute($request)), JsonResponse::HTTP_OK);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateUserRequest $request, User $user): JsonResponse
    {
        return response()->json(new UserResource(UpdateUser::fromRequest($request)->perform()), JsonResponse::HTTP_OK);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(DeleteUserRequest $request, User $user): JsonResponse
    {
        DeleteUser::fromRequest($request)->perform();

        return response()->json([], JsonResponse::HTTP_NO_CONTENT);
    }

    /**
     * Restore the specified resource from storage.
     */
    public function restore(RestoreUserRequest $request): JsonResponse
    {
        return response()->json(new UserResource(RestoreUser::fromRequest($request)->perform()), JsonResponse::HTTP_OK);
    }
}
