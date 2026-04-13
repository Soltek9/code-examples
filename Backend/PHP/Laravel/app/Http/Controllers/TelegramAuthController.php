<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use App\Http\Requests\TelegramUsers\StoreTelegramUserRequest;
use App\Actions\User\CreateTelegramUser;
use App\Services\AuthService;
use App\DTO\User\TelegramUserDTO;
use App\Models\TelegramUser;
use App\Models\User;

class TelegramAuthController extends Controller
{
    /**
     * Create a new TelegramAuthController instance.
     *
     * @return void
     */
    public function __construct()
    {}

    /**
     * Login the user via Telegram widget.
     * Redirects the user to Telegram Auth.
     *
     * @return \Illuminate\Http\RedirectResponse
     */
    public function login(): RedirectResponse
    {
        return Socialite::driver('telegram')->redirect();
    }

    /*
     * Accepts returned data and works with it (e.g. saves user to database, creates a session, etc.).
     * Get a JWT via given Telegram widget returned data.
     * Authenticates the user and returns a JWT.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function handleRedirectCallback(): JsonResponse
    {
        $tgUser = Socialite::driver('telegram')->user();

        if (!$tgUser->telegram_id) {
            return response()->json(['error' => 'Unauthorized'], JsonResponse::HTTP_UNAUTHORIZED);
        }

        $telegramUserDTO = TelegramUserDTO::from([
            'telegram_id' => $tgUser->telegram_id,
            'telegram_username' => $tgUser->telegram_username,
        ]);
        $telegramUser = CreateTelegramUser::fromDTO($telegramUserDTO)->perform();

        return AuthService::fromAuthType(TelegramUser::AUTH_TYPE)->login($telegramUser->user);
    }

    /*
     * Accepts returned data and works with it (e.g. saves user to database, creates a session, etc.).
     * Get a JWT via given Telegram app initiated data.
     * Authenticates the user and returns a JWT.
     *
     * @param \App\Http\Requests\TelegramUsers\StoreTelegramUserRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function handleCallback(StoreTelegramUserRequest $request): JsonResponse
    {
        $initData = $request->validated('initData');
        $tgUser = Socialite::driver('telegram')->userFromToken($initData);

        if (!$tgUser->telegram_id) {
            return response()->json(['error' => 'Unauthorized'], JsonResponse::HTTP_UNAUTHORIZED);
        }

        $telegramUserDTO = new TelegramUserDTO($tgUser->telegram_id, $tgUser->telegram_username);
        $telegramUser = CreateTelegramUser::fromDTO($telegramUserDTO)->perform();

        return AuthService::fromAuthType(TelegramUser::AUTH_TYPE)->login($telegramUser->user);
    }
}
