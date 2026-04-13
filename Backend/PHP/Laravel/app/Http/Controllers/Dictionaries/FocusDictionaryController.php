<?php

namespace App\Http\Controllers\Dictionaries;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Http\Controllers\Controller;
use App\Http\Resources\DictionaryResource;
use App\Queries\Dictionaries\FocusDictionaryIndexQuery;
use App\Models\Dictionaries\FocusDictionary;
use OpenApi\Attributes as OA;

class FocusDictionaryController extends Controller
{
    public function index(Request $request, FocusDictionaryIndexQuery $query): JsonResponse
    {
        return response()->json(DictionaryResource::collection($query->execute($request)), JsonResponse::HTTP_OK);
    }
}
