<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Enums\UserStatusEnum;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('lastname')->nullable();
            $table->string('patronymic')->nullable();
            $table->string('slug')->unique();
            $table->string('status', 20)->default(UserStatusEnum::LOOKING_PROJECT->value);
            $table->string('slogan')->nullable();
            $table->date('birthday')->nullable();
            $table->longText('education')->nullable();
            $table->longText('work')->nullable();
            $table->string('website')->nullable();
            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('region')->nullable();
            $table->decimal('latitude', 10, 8)->nullable();
            $table->decimal('longitude', 11, 8)->nullable();
            $table->longText('promo_description')->nullable();
            $table->text('about')->nullable();
            $table->jsonb('meta')->nullable();
            $table->softDeletes();
            $table->timestamp('last_seen_at')->nullable();

            $table->index('status', 'users_status_index');
            $table->index('city', 'users_city_index');
            $table->index('region', 'users_region_index');
            $table->index('birthday', 'users_birthday_index');
            $table->index('last_seen_at', 'users_last_seen_at_index');
            $table->index(['status', 'city'], 'users_status_city_index');
            $table->index(['status', 'region'], 'users_status_region_index');
            $table->index(['status', 'last_seen_at'], 'users_status_last_seen_index');
            $table->index(['status', 'birthday'], 'users_status_birthday_index');
            $table->index(['city', 'birthday'], 'users_city_birthday_index');
            $table->index(['region', 'birthday'], 'users_region_birthday_index');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique('users_slug_unique');
            $table->dropIndex('users_status_index');
            $table->dropIndex('users_city_index');
            $table->dropIndex('users_region_index');
            $table->dropIndex('users_birthday_index');
            $table->dropIndex('users_last_seen_at_index');
            $table->dropIndex('users_status_city_index');
            $table->dropIndex('users_status_region_index');
            $table->dropIndex('users_status_last_seen_index');
            $table->dropIndex('users_status_birthday_index');
            $table->dropIndex('users_city_birthday_index');
            $table->dropIndex('users_region_birthday_index');

            $table->dropSoftDeletes();
        });
    }
};
