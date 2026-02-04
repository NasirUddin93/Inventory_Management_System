<?php

namespace App\Http\Traits;

use Illuminate\Http\JsonResponse;

trait HandlesCompanyScope
{
    /**
     * Get the company ID for the authenticated user
     * Falls back to company_id = 1 if user has no company assigned (for testing)
     */
    protected function getCompanyId(): int
    {
        $user = auth()->user();
        
        if (!$user) {
            return 1; // Default for testing
        }
        
        // If user has company relationship
        if ($user->company) {
            return $user->company->id;
        }
        
        // If user has company_id directly
        if ($user->company_id) {
            return $user->company_id;
        }
        
        // Default fallback for testing
        return 1;
    }

    /**
     * Get the company for the authenticated user
     * Returns null if no company is assigned
     */
    protected function getCompany()
    {
        $user = auth()->user();
        
        if (!$user) {
            return null;
        }
        
        return $user->company ?? null;
    }

    /**
     * Check if user has a valid company
     */
    protected function hasCompany(): bool
    {
        $user = auth()->user();
        return $user && ($user->company || $user->company_id);
    }

    /**
     * Return error if no company is assigned
     */
    protected function requireCompany(): ?JsonResponse
    {
        if (!$this->hasCompany() && auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'No company assigned to user. Please contact administrator.',
            ], 403);
        }
        
        return null;
    }
}
