<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use App\Commands\Project\CreateNewProject;
use App\Commands\Project\UpdateProject;
use App\Commands\Project\DeleteProject;
use App\Commands\Project\RestoreProject;
use App\Http\Requests\Project\ProjectIndexRequest;
use App\Http\Requests\Project\CreateProjectRequest;
use App\Http\Requests\Project\ShowProjectRequest;
use App\Http\Requests\Project\UpdateProjectRequest;
use App\Http\Requests\Project\DeleteProjectRequest;
use App\Http\Requests\Project\RestoreProjectRequest;
use App\Http\Resources\Project\ProjectResource;
use App\Http\Resources\Project\ProjectShortResource;
use App\Queries\Project\ProjectIndexQuery;
use App\Queries\Project\MyProjectIndexQuery;
use App\Queries\Project\ShowProjectQuery;
use App\Models\Project;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(ProjectIndexRequest $request, ProjectIndexQuery $query): JsonResponse
    {
        return response()->json(ProjectShortResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }

    /**
     * Display a listing of the resource.
     */
    public function my(ProjectIndexRequest $request, MyProjectIndexQuery $query): JsonResponse
    {
        return response()->json(ProjectShortResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }

    /**
     * Display the specified resource.
     */
    public function show(ShowProjectRequest $request, ShowProjectQuery $query): JsonResponse
    {
        return response()->json(new ProjectResource($query->execute($request)), JsonResponse::HTTP_OK);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function store(CreateProjectRequest $request): JsonResponse
    {
        $newProject = CreateNewProject::fromRequest($request)->perform();

        if (!$newProject) {
            return response()->json([
                'error' => 'ContentNotCreated',
                'message' => 'Failed to created the new project',
            ], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }

        return response()->json(new ProjectResource($newProject), JsonResponse::HTTP_CREATED);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProjectRequest $request, Project $project): JsonResponse
    {
        return response()->json(new ProjectResource(UpdateProject::fromRequest($request)->perform()), JsonResponse::HTTP_OK);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(DeleteProjectRequest $request, Project $project): JsonResponse
    {
        DeleteProject::fromRequest($request)->perform();

        return response()->json([], JsonResponse::HTTP_NO_CONTENT);
    }

    /**
     * Restore the specified resource from storage.
     */
    public function restore(RestoreProjectRequest $request): JsonResponse
    {
        return response()->json(new ProjectResource(RestoreProject::fromRequest($request)->perform()), JsonResponse::HTTP_OK);
    }
}
