<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Traits\BelongsToUser;

class TelegramUser extends Model
{
    use BelongsToUser, HasFactory;

    const AUTH_TYPE = 'telegram';

    /**
     * The table name.
     *
     * @var string
     */
    protected $table = 'telegram_users';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'telegram_id',
        'telegram_username',
    ];

    /**
     * The attributes that should be loaded by default.
     *
     * @var list<string>
     */
    protected $with = ['user'];
}
