<?php

namespace App\Http\Controllers\Dictionaries;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Http\Controllers\Controller;
use App\Http\Resources\DictionaryResource;
use App\Queries\Dictionaries\UserImprovementDictionaryIndexQuery;
use App\Models\Dictionaries\UserImprovementDictionary;

class UserImprovementDictionaryController extends Controller
{
    public function index(Request $request, UserImprovementDictionaryIndexQuery $query): JsonResponse
    {
        return response()->json(DictionaryResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }
}
