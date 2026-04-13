<?php

namespace App\Services;

use Illuminate\Http\JsonResponse;
use App\DTO\User\UserAuthDTO;
use App\Models\User;

class AuthService
{
    /**
     * Create a new AuthService instance.
     *
     * @param string $authType
     * @return \App\Services\AuthService
     */
    public function __construct(public readonly string $authType = User::AUTH_TYPE_EMAIL)
    {}

    /**
     * Create a new AuthService instance from the default auth type.
     *
     * @return \App\Services\AuthService
     */
    public static function defaultAuthType(): self
    {
        return self::fromAuthType(User::AUTH_TYPE_EMAIL);
    }

    /**
     * Create a new AuthService instance from the auth type.
     *
     * @param string $authType
     * @return \App\Services\AuthService
     */
    public static function fromAuthType(string $authType): self
    {
        return new self($authType);
    }

    /**
     * Login the user.
     *
     * @param \App\Models\User $user
     * @return \Illuminate\Http\JsonResponse
     */
    public function login(User $user): JsonResponse
    {
        $token = auth()->login($user);

        return $this->respondWithToken($token);
    }

    /**
     * Attempt to login the user.
     *
     * @param \App\DTO\User\UserAuthDTO $userAuthDTO
     * @return \Illuminate\Http\JsonResponse
     */
    public function attemptLogin(UserAuthDTO $userAuthDTO): JsonResponse
    {
        if (!$token = auth()->attempt($userAuthDTO->toArray())) {
            return response()->json(['error' => 'Unauthorized'], JsonResponse::HTTP_UNAUTHORIZED);
        }

        return $this->respondWithToken($token);
    }

    /**
     * Refresh a token.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function refresh(): JsonResponse
    {
        return $this->respondWithToken(auth()->refresh());
    }

    /**
     * Get the token array structure.
     *
     * @param  string $token
     *
     * @return \Illuminate\Http\JsonResponse
     */
    protected function respondWithToken(string $token): JsonResponse
    {
        return response()->json([
            'auth_type' => $this->authType ?? User::AUTH_TYPE_EMAIL,
            'token_type' => 'Bearer',
            'token' => $token,
            'expires_in' => auth()->factory()->getTTL() * 60
        ], JsonResponse::HTTP_OK);
    }
}
