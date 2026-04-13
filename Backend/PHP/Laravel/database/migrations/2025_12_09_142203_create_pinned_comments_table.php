<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Create the pinned_comments table.
     *
     * This table stores user-specific "pinned" markers for comments.
     * It is ephemeral metadata, not content-critical.
     *
     * - user_id uses onDelete('cascade'): 
     *   Pinned status is a user action and can be safely dropped when user is force-deleted.
     * 
     * - comment_id uses onDelete('cascade'):
     *   If a comment is permanently deleted, its pins should also be removed.
     *
     * - No softDeletes: this is a lightweight association without audit requirements.
     */
    public function up()
    {
        Schema::create('pinned_comments', function (Blueprint $table) {
            $table->id();

            /**
             * Note: 
             * - user_id: cascade delete — pinned comments are user actions, not content.
             * - comment_id: cascade delete — if comment is gone, pin loses meaning.
             * 
             * In contrast, actual comments use onDelete('restrict') to protect valuable content.
             */
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('comment_id')->constrained('comments')->onDelete('cascade');

            $table->timestamps();

            $table->unique(['user_id', 'comment_id'], 'pinned_comments_unique');

            $table->index('comment_id', 'pinned_comments_comment_id_index');
        });
    }

    public function down()
    {
        Schema::dropIfExists('pinned_comments');
    }
};
