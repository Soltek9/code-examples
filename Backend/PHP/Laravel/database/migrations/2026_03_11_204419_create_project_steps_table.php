<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Enums\ProjectStepStatusEnum;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('project_steps', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained('projects')->onDelete('restrict');
            $table->foreignId('user_id')->constrained('users')->onDelete('restrict');
            $table->string('name');
            $table->string('status', 20)->default(ProjectStepStatusEnum::DRAFT->value);
            $table->text('description');
            $table->dateTime('started_at')->nullable();
            $table->dateTime('finished_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index('project_id', 'project_steps_project_id_index');
            $table->index('user_id', 'project_steps_user_id_index');
            $table->index('status', 'project_steps_status_index');
            $table->index('started_at', 'project_steps_started_at_index');
            $table->index('finished_at', 'project_steps_finished_at_index');
            $table->index(['project_id', 'status'], 'project_steps_project_status_index');
            $table->index(['project_id', 'started_at'], 'project_steps_project_started_index');
            $table->index(['project_id', 'finished_at'], 'project_steps_project_finished_index');
            $table->index(['user_id', 'status'], 'project_steps_user_status_index');
            $table->index(['user_id', 'started_at'], 'project_steps_user_started_index');
            $table->index(['user_id', 'finished_at'], 'project_steps_user_finished_index');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('project_steps');
    }
};
