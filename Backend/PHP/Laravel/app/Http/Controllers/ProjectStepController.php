<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use App\Commands\ProjectStep\CreateNewProjectStep;
use App\Commands\ProjectStep\UpdateProjectStep;
use App\Commands\ProjectStep\DeleteProjectStep;
use App\Commands\ProjectStep\RestoreProjectStep;
use App\Http\Requests\ProjectStep\ProjectStepIndexRequest;
use App\Http\Requests\ProjectStep\CreateProjectStepRequest;
use App\Http\Requests\ProjectStep\ShowProjectStepRequest;
use App\Http\Requests\ProjectStep\UpdateProjectStepRequest;
use App\Http\Requests\ProjectStep\DeleteProjectStepRequest;
use App\Http\Requests\ProjectStep\RestoreProjectStepRequest;
use App\Http\Resources\ProjectStep\ProjectStepResource;
use App\Http\Resources\ProjectStep\MyProjectStepResource;
use App\Queries\ProjectStep\ProjectStepIndexQuery;
use App\Queries\ProjectStep\MyProjectStepIndexQuery;
use App\Models\Project;
use App\Models\ProjectStep;

class ProjectStepController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(ProjectStepIndexRequest $request, ProjectStepIndexQuery $query, Project $project): JsonResponse
    {
        return response()->json(ProjectStepResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }

    /**
     * Display a listing of the resource.
     */
    public function my(ProjectStepIndexRequest $request, MyProjectStepIndexQuery $query): JsonResponse
    {
        return response()->json(MyProjectStepResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }

    /**
     * Display the specified resource.
     */
    public function show(ShowProjectStepRequest $request): JsonResponse
    {
        return response()->json(new ProjectStepResource($request->step), JsonResponse::HTTP_OK);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function store(CreateProjectStepRequest $request, Project $project): JsonResponse
    {
        return response()->json(new ProjectStepResource(CreateNewProjectStep::fromRequest($request)->perform()), JsonResponse::HTTP_CREATED);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProjectStepRequest $request, Project $project, ProjectStep $step): JsonResponse
    {
        return response()->json(new ProjectStepResource(UpdateProjectStep::fromRequest($request)->perform()), JsonResponse::HTTP_OK);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(DeleteProjectStepRequest $request, Project $project, ProjectStep $step): JsonResponse
    {
        DeleteProjectStep::fromRequest($request)->perform();

        return response()->json([], JsonResponse::HTTP_NO_CONTENT);
    }

    /**
     * Restore the specified resource from storage.
     */
    public function restore(RestoreProjectStepRequest $request): JsonResponse
    {
        return response()->json(new ProjectStepResource(RestoreProjectStep::fromRequest($request)->perform()), JsonResponse::HTTP_OK);
    }
}
