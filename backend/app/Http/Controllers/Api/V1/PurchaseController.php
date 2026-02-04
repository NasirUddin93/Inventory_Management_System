<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class PurchaseController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(['message' => 'List purchases']);
    }

    public function store(Request $request): JsonResponse
    {
        return response()->json(['message' => 'Create purchase']);
    }

    public function show(string $id): JsonResponse
    {
        return response()->json(['message' => "Show purchase {$id}"]);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        return response()->json(['message' => "Update purchase {$id}"]);
    }
}
