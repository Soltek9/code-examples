<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('user_improvements_dictionary', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255)->unique();
            $table->text('description')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('user_improvements', function (Blueprint $table) {
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('improvement_id')->constrained('user_improvements_dictionary')->cascadeOnDelete();

            $table->unique(['user_id', 'improvement_id'], 'user_improvement_relation_unique');
            $table->index('improvement_id', 'user_improvements_improvement_id_index');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_improvements');
        Schema::dropIfExists('user_improvements_dictionary');
    }
};
