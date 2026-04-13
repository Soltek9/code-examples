<?php

namespace App\Contracts\Commands;

use App\Http\Requests\Comment\CreateCommentRequest;

interface CreatedCommentFromRequest
{
    public static function fromRequest(CreateCommentRequest $request): static;
}
