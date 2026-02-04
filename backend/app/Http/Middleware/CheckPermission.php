<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckPermission
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next, string $module = '', string $action = ''): Response
    {
        if (!auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 401);
        }

        $user = auth()->user();

        // Check if user has permission for this module/action
        if (!$user->hasPermission($module, $action, $user->company_id)) {
            return response()->json([
                'success' => false,
                'message' => 'Forbidden: You do not have permission to perform this action',
            ], 403);
        }

        return $next($request);
    }
}
