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
        Schema::create('focuses_dictionary', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255)->unique();
            $table->text('description')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('focusable', function (Blueprint $table) {
            $table->foreignId('focus_id')->constrained('focuses_dictionary')->cascadeOnDelete();
            $table->bigInteger('focusable_id');
            $table->string('focusable_type', 50);

            $table->unique(['focus_id', 'focusable_id', 'focusable_type'], 'focusable_unique');

            $table->index(['focusable_type', 'focusable_id'], 'focusable_type_id_index');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('focusable');
        Schema::dropIfExists('focuses_dictionary');
    }
};
