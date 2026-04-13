<?php

namespace App\Notifications;

use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Bus\Queueable;
use App\Http\Resources\Notifications\CommentResource;
use App\Http\Resources\Notifications\UserResource;

class CommentReplyCreated extends CommentCreated
{
    use Queueable;

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->line('Новый ответ на ваш комментарий')
            ->action('Ссылка', url('/'))
            ->line('К вашему комментарию был написан ответ');
    }

    public function toArray($notifiable): array
    {
        return [
            'type' => 'answer',
            'comment' => new CommentResource($this->comment),
            'user' => new UserResource($this->comment->author)
        ];
    }

    public function toBroadcast($notifiable): BroadcastMessage
    {
        return new BroadcastMessage([
            'message' => __('notifications.comment_reply_created', [
                'comment' => $this->comment->comment,
                'user' => $this->comment->author->name
            ])
        ]);
    }
}
