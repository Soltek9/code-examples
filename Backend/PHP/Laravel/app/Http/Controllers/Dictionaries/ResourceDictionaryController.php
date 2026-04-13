<?php

namespace App\Http\Controllers\Dictionaries;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Http\Controllers\Controller;
use App\Http\Resources\DictionaryResource;
use App\Queries\Dictionaries\ResourceDictionaryIndexQuery;
use App\Models\Dictionaries\ResourceDictionary;
use OpenApi\Attributes as OA;

class ResourceDictionaryController extends Controller
{
    public function index(Request $request, ResourceDictionaryIndexQuery $query): JsonResponse
    {
        return response()->json(DictionaryResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }
}
