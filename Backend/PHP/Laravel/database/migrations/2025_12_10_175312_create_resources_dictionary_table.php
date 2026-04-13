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
        Schema::create('resources_dictionary', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255)->unique();
            $table->text('description')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('resourceable', function (Blueprint $table) {
            $table->foreignId('resource_id')->constrained('resources_dictionary')->cascadeOnDelete();
            $table->bigInteger('resourceable_id');
            $table->string('resourceable_type', 50);

            $table->unique(['resource_id', 'resourceable_id', 'resourceable_type'], 'resourceables_unique');

            $table->index(['resourceable_type', 'resourceable_id'], 'resourceables_type_id_index');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('resourceable');
        Schema::dropIfExists('resources_dictionary');
    }
};
