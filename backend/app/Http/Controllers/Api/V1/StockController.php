<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class StockController extends Controller
{
    public function balance(): JsonResponse
    {
        return response()->json(['message' => 'Stock balance']);
    }

    public function opening(Request $request): JsonResponse
    {
        return response()->json(['message' => 'Opening stock entry']);
    }

    public function adjustment(Request $request): JsonResponse
    {
        return response()->json(['message' => 'Stock adjustment']);
    }
}
