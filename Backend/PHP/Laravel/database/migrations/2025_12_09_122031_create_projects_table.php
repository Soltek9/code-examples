<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Enums\Project\ProjectStageEnum;
use App\Enums\Project\ProjectStatusEnum;
use App\Enums\Project\ProjectTypeEnum;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->foreignId('author_id')->constrained('users')->onDelete('restrict');
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('type', 20)->default(ProjectTypeEnum::ONE_TIME->value);
            $table->string('stage', 20)->default(ProjectStageEnum::IDEA->value);
            $table->string('status', 20)->default(ProjectStatusEnum::DRAFT->value);
            $table->string('website')->nullable();
            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('region')->nullable();
            $table->decimal('latitude', 10, 8)->nullable();
            $table->decimal('longitude', 10, 8)->nullable();
            $table->text('description');
            $table->text('env_factor');
            $table->text('expected_result');
            $table->text('initial_state');
            $table->text('necessary_actions');
            $table->text('implementation');
            $table->jsonb('meta')->nullable();
            $table->dateTime('published_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index('author_id', 'projects_author_id_index');
            $table->index('type', 'projects_type_index');
            $table->index('stage', 'projects_stage_index');
            $table->index('status', 'projects_status_index');
            $table->index('published_at', 'projects_published_at_index');
            $table->index(['author_id', 'published_at'], 'projects_author_published_idx');
            $table->index(['type', 'stage'], 'projects_type_stage_index');
            $table->index(['status', 'published_at'], 'projects_status_published_index');
            $table->index(['status', 'type'], 'projects_status_type_index');
            $table->index(['status', 'stage'], 'projects_status_stage_index');
            $table->index(['status', 'type', 'published_at'], 'projects_status_type_published_index');
            $table->index(['status', 'type', 'stage', 'published_at'], 'projects_status_type_stage_published_index');
            $table->index(['status', 'city'], 'projects_status_city_index');
            $table->index(['status', 'region'], 'projects_status_region_index');
            $table->index(['status', 'city', 'published_at'], 'projects_status_city_published_index');
            $table->index(['status', 'region', 'published_at'], 'projects_status_region_published_index');
        });

        Schema::create('project_members', function (Blueprint $table) {
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('project_id')->constrained('projects')->cascadeOnDelete();

            $table->unique(['user_id', 'project_id'], 'project_member_relation_unique');
            $table->index('project_id', 'project_members_project_id_index');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
