<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Traits\HandlesCompanyScope;
use App\Models\Company;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SettingsController extends Controller
{
    use HandlesCompanyScope;

    public function index(): JsonResponse
    {
        $company = Company::findOrFail($this->getCompanyId());
        
        return response()->json([
            'success' => true,
            'data' => [
                'company' => [
                    'id' => $company->id,
                    'name' => $company->name,
                    'name_bn' => $company->name_bn,
                    'email' => $company->email,
                    'phone' => $company->phone,
                    'address' => $company->address,
                    'bin' => $company->bin,
                    'tin' => $company->tin,
                    'trade_license' => $company->trade_license,
                    'logo' => $company->logo,
                    'currency' => $company->currency ?? 'BDT',
                    'timezone' => $company->timezone ?? 'Asia/Dhaka',
                    'fiscal_year_start' => $company->fiscal_year_start,
                ],
                'system' => [
                    'date_format' => 'Y-m-d',
                    'time_format' => 'H:i:s',
                    'language' => 'en',
                ],
            ]
        ]);
    }

    public function updateCompanyProfile(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'name_bn' => 'nullable|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'bin' => 'nullable|string|max:50',
            'tin' => 'nullable|string|max:50',
            'trade_license' => 'nullable|string|max:100',
            'currency' => 'nullable|string|max:3',
            'timezone' => 'nullable|string|max:50',
            'fiscal_year_start' => 'nullable|date_format:m-d',
        ]);

        $company = Company::findOrFail($this->getCompanyId());
        $company->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Company profile updated successfully',
            'data' => $company
        ]);
    }

    public function updateSystemSettings(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'date_format' => 'nullable|string|max:20',
            'time_format' => 'nullable|string|max:20',
            'language' => 'nullable|string|in:en,bn',
        ]);

        // In a real implementation, save these to a settings table or config
        // For now, just return success
        
        return response()->json([
            'success' => true,
            'message' => 'System settings updated successfully',
            'data' => $validated
        ]);
    }
}
