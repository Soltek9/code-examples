<?php

namespace App\Http\Controllers\Dictionaries;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Http\Controllers\Controller;
use App\Http\Resources\DictionaryResource;
use App\Queries\Dictionaries\ParticipationDictionaryIndexQuery;
use App\Models\Dictionaries\ParticipationDictionary;
use OpenApi\Attributes as OA;

class ParticipationDictionaryController extends Controller
{
    public function index(Request $request, ParticipationDictionaryIndexQuery $query): JsonResponse
    {
        return response()->json(DictionaryResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }
}
