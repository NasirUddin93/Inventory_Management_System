<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Traits\HandlesCompanyScope;
use App\Models\SalesOrder;
use App\Services\SalesService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;

class SalesOrderController extends Controller
{
    use HandlesCompanyScope;

    protected SalesService $salesService;

    public function __construct(SalesService $salesService)
    {
        $this->salesService = $salesService;
    }

    /**
     * GET /api/sales-orders
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $companyId = $this->getCompanyId();
            $soList = SalesOrder::where('company_id', $companyId)
                                 ->with(['customer', 'items'])
                                 ->get();

            return response()->json([
                'success' => true,
                'data' => $soList,
            ]);
        } catch (\Exception $e) {
            \Log::error('SalesOrder Index Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to load sales orders: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * POST /api/sales-orders
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'warehouse_id' => 'required|exists:warehouses,id',
            'order_number' => 'required|unique:sales_orders',
            'currency' => 'required|in:BDT,USD,EUR',
        ]);

        $validated['company_id'] = $this->getCompanyId();
        $so = $this->salesService->createSalesOrder($validated);

        return response()->json([
            'success' => true,
            'message' => 'Sales Order created successfully',
            'data' => $so->load(['customer', 'items']),
        ], 201);
    }

    /**
     * GET /api/sales-orders/{id}
     */
    public function show($id): JsonResponse
    {
        $so = SalesOrder::findOrFail($id);
        $so->load(['customer', 'warehouse', 'items.item']);

        return response()->json([
            'success' => true,
            'data' => $so,
        ]);
    }

    /**
     * PUT /api/sales-orders/{id}
     */
    public function update(Request $request, $id): JsonResponse
    {
        $so = SalesOrder::findOrFail($id);

        if ($so->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only edit draft sales orders',
            ], 422);
        }

        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'warehouse_id' => 'required|exists:warehouses,id',
            'order_number' => [
                'required',
                Rule::unique('sales_orders', 'order_number')->ignore($so->id),
            ],
            'currency' => 'required|in:BDT,USD,EUR',
        ]);

        $so->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Sales Order updated successfully',
            'data' => $so->load(['customer', 'items']),
        ]);
    }

    /**
     * POST /api/sales-orders/{id}/confirm
     */
    public function confirm($id): JsonResponse
    {
        $so = SalesOrder::findOrFail($id);

        if (!$this->salesService->confirmSalesOrder($so)) {
            return response()->json([
                'success' => false,
                'message' => 'Cannot confirm from current status',
            ], 422);
        }

        return response()->json([
            'success' => true,
            'message' => 'Sales Order confirmed successfully',
            'data' => $so->load(['customer', 'items']),
        ]);
    }

    /**
     * DELETE /api/sales-orders/{id}
     */
    public function destroy($id): JsonResponse
    {
        $so = SalesOrder::findOrFail($id);

        if ($so->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only delete draft sales orders',
            ], 422);
        }

        $so->delete();

        return response()->json([
            'success' => true,
            'message' => 'Sales Order deleted successfully',
        ]);
    }
}
