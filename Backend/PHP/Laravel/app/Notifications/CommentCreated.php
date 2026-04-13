<?php

namespace App\Notifications;

use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Bus\Queueable;
use App\Http\Resources\Notifications\CommentResource;
use App\Http\Resources\Notifications\UserResource;
use App\Models\Comment;

class CommentCreated extends Notification implements ShouldBroadcast
{
    use Queueable;

    public function __construct(protected Comment $comment)
    {}

    public function via($notifiable)
    {
        return ['database', 'mail', 'broadcast'];
    }

    /**
     * Get the mail representation of the notification.
     *
     * @param  mixed  $notifiable
     * @return MailMessage
     */
    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
                    ->line('Создан новый комментарий')
                    ->action('Ссылка', url('/'))
                    ->line('К проекту был добавлен комментарий');
    }

    /**
     * @param $notifiable
     * @return string[]
     */
    public function toArray($notifiable): array
    {
        return [
            'type' => 'comment',
            'comment' => new CommentResource($this->comment),
            'user' => new UserResource($this->comment->author)
        ];
    }

    public function toBroadcast($notifiable): BroadcastMessage
    {
        return new BroadcastMessage([
            'message' => __('notifications.comment_created', [
                'user' => $this->comment->author->name
            ])
        ]);
    }
}
