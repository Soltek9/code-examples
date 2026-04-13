<?php

namespace App\Commands\Comment;

use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\DB;
use App\Contracts\Commands\CreatedCommentFromRequest;
use App\Contracts\Commentable;
use App\Http\Requests\Comment\CreateCommentRequest;
use App\Notifications\CommentCreated;
use App\Notifications\CommentReplyCreated;
use App\Enums\CommentTypeEnum;
use App\Models\Comment;
use App\Models\User;
use Exception;
use Log;

class CreateNewComment implements CreatedCommentFromRequest
{
    /**
     * @param User $user
     * @param Commentable|null $commentableEntity
     * @param string $text
     * @param CommentTypeEnum $type
     * @param Comment|null $parentComment
     */
    public function __construct(
        protected readonly User $user,
        protected readonly ?Commentable $commentableEntity = null,
        protected readonly CommentTypeEnum $type,
        protected readonly string $text,
        protected readonly ?Comment $parentComment = null,
    )
    {}

    public function perform(): Comment
    {
        if (!$this->replyBelongsToSameEntity()) {
            throw ValidationException::withMessages([
                'email' => [__('messages.invalid_commentable_entity')],
            ]);
        }

        $comment = $this->createComment();
        // $this->notifyUsers($comment); // TODO: implement notification

        return $comment;
    }

    private function createComment(): Comment
    {
        $comment = new Comment;

        DB::transaction(function() use ($comment) {
            $comment->author()->associate($this->user);
            $comment->commentable()->associate($this->commentableEntity);

            if ($this->parentComment) {
                $comment->parent()->associate($this->parentComment);
            }

            $comment->fill([
                'type' => $this->type,
                'comment' => $this->text,
            ])->save();
        });

        return $comment;
    }

    private function notifyUsers($comment): void
    {
        try {
            $this->commentableEntity->author->notify(new CommentCreated($comment));
            $this->parentComment?->author->notify(new CommentReplyCreated($comment));
        } catch (Exception $exception) {
            Log::info("Unable to send comment notification {$exception->getMessage()}");
        }

    }

    private function replyBelongsToSameEntity(): bool
    {
        return ($this->commentableEntity->exists && $this->commentableEntity instanceof Commentable) &&
               (!$this->parentComment || $this->parentComment?->commentable->id === $this->commentableEntity->id);
    }

    public static function fromRequest(CreateCommentRequest $request): static
    {
        return new static(
            $request->user(),
            $request->route('entity') ?? null,
            $request->commentType(),
            $request->input('text'),
            Comment::find($request->input('parent_id'))
        );
    }
}
