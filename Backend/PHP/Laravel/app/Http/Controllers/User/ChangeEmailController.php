<?php

namespace App\Http\Controllers\User;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\JsonResponse;
use App\Http\Controllers\Controller;
use App\Http\Requests\User\ChangeProfileEmailRequest;

class ChangeEmailController extends Controller
{
    public function __invoke(ChangeProfileEmailRequest $request): JsonResponse
    {
        $email = $request->input('email');
        $user  = $request->user();

        if ($email !== $user->email &&
            $user instanceof MustVerifyEmail
        ) {
            $this->updateVerifiedUser($user, $email);
        }

        return response()->json([], JsonResponse::HTTP_OK);
    }

    protected function updateVerifiedUser($user, string $email)
    {
        $user->forceFill(['email_verified_at' => null])->save();
        //$user->sendEmailVerificationNotification();
    }
}
