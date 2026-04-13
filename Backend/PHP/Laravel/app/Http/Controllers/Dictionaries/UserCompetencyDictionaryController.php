<?php

namespace App\Http\Controllers\Dictionaries;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Http\Controllers\Controller;
use App\Http\Resources\DictionaryResource;
use App\Queries\Dictionaries\UserCompetencyDictionaryIndexQuery;
use App\Models\Dictionaries\UserCompetencyDictionary;
use OpenApi\Attributes as OA;

class UserCompetencyDictionaryController extends Controller
{
    public function index(Request $request, UserCompetencyDictionaryIndexQuery $query): JsonResponse
    {
        return response()->json(DictionaryResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }
}
