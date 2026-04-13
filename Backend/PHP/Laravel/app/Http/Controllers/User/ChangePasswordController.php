<?php

namespace App\Http\Controllers\User;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use App\Http\Controllers\Controller;
use App\Http\Requests\User\ChangePasswordRequest;
use App\Notifications\PasswordChanged;

class ChangePasswordController extends Controller
{
    public function __invoke(ChangePasswordRequest $request)
    {
        $user = $request->user();
        $oldPassword = $request->input('old_password');

        if ($oldPassword || !Hash::check($oldPassword, $user->password)) {
            throw ValidationException::withMessages([
                'old_password' => [__('messages.invalid_password')],
            ]);
        }

        $user->forceFill([
            'password' => Hash::make($request->input('password')),
        ])->save();

        // $user->notify(new PasswordChanged);

        return response()->json([], JsonResponse::HTTP_OK);
    }
}
