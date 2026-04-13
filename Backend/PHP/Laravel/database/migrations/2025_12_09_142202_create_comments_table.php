<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Enums\CommentTypeEnum;

return new class extends Migration
{
    public function up()
    {
        Schema::create('comments', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('parent_id')->nullable();
            $table->foreignId('author_id')->constrained('users')->onDelete('restrict');

            // Polymorphic relationship: commentable
            $table->bigInteger('commentable_id');
            $table->string('commentable_type', 50);

            $table->string('type', 20)->default(CommentTypeEnum::DEFAULT->value);
            $table->text('comment');
            $table->boolean('edited')->default(false);
            $table->timestamps();
            $table->softDeletes();

            $table->index('author_id', 'comments_author_id_index');
            $table->index('parent_id', 'comments_parent_id_index');
            $table->index(['author_id', 'type'], 'comments_author_type_index');
            $table->index(['author_id', 'commentable_type', 'type'], 'comments_author_commentable_type_index');
            $table->index(['commentable_type', 'commentable_id'], 'comments_commentable_index');
            $table->index(['commentable_type', 'commentable_id', 'type'], 'comments_commentable_type_index');
            $table->index(['commentable_type', 'commentable_id', 'created_at'], 'comments_commentable_created_index');
            $table->index(['commentable_type', 'type'], 'comments_type_filter_index');
        });
    }

    public function down()
    {
        Schema::dropIfExists('comments');
    }
};
