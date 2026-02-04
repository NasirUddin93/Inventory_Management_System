<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Traits\HandlesCompanyScope;
use App\Models\AuditLog;
use Illuminate\Http\JsonResponse;

class AuditController extends Controller
{
    use HandlesCompanyScope;

    public function index(): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $logs = AuditLog::forCompany($companyId)
            ->with('user')
            ->orderByDesc('created_at')
            ->paginate(50);

        return response()->json([
            'success' => true,
            'data' => $logs,
        ]);
    }
}
