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
        Schema::create('participations_dictionary', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255)->unique();
            $table->text('description')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('participationable', function (Blueprint $table) {
            $table->foreignId('participation_id')->constrained('participations_dictionary')->cascadeOnDelete();
            $table->bigInteger('participationable_id');
            $table->string('participationable_type', 50);

            $table->unique(['participation_id', 'participationable_id', 'participationable_type'], 'participationables_unique');

            $table->index(['participationable_type', 'participationable_id'], 'participationables_type_id_index');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('participationable');
        Schema::dropIfExists('participations_dictionary');
    }
};
