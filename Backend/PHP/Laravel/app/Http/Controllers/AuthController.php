<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use App\Actions\User\CreateNewUser;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Resources\User\UserProfileResourse;
use App\Services\AuthService;
use App\DTO\User\UserAuthDTO;
use App\DTO\User\UserRegisterDTO;

class AuthController extends Controller
{
    /**
     * Create a new AuthController instance.
     *
     * @return void
     */
    public function __construct()
    {}

    /**
     * Get a JWT via given credentials.
     *
     * @param \App\Http\Requests\Auth\LoginRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function login(LoginRequest $request): JsonResponse
    {
        return AuthService::defaultAuthType()->attemptLogin(UserAuthDTO::fromRequest($request));
    }

    /**
     * Register a new user.
     *
     * @param \App\Http\Requests\Auth\RegisterRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function register(RegisterRequest $request): JsonResponse
    {
        $newUser = CreateNewUser::fromDTO(UserRegisterDTO::fromRequest($request))->perform();

        if (!$newUser) {
            return response()->json(['error' => 'Failed to registered the new user'], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }

        return AuthService::defaultAuthType()->login($newUser);
    }

    /**
     * Get the authenticated User.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function me(): JsonResponse
    {
        return response()->json(new UserProfileResourse(auth()->user()), JsonResponse::HTTP_OK);
    }

    /**
     * Refresh a token.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function refresh(): JsonResponse
    {
        return AuthService::defaultAuthType()->refresh();
    }

    /**
     * Log the user out (Invalidate the token).
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function logout(): JsonResponse
    {
        auth()->logout();

        return response()->json(['message' => 'Successfully logged out'], JsonResponse::HTTP_OK);
    }
}
