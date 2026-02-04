<?php

namespace App\Services;

use App\Models\StatusType;
use Illuminate\Database\Eloquent\Collection;

class StatusService
{
    private array $statusTransitions = [
        'purchase_order' => [
            'draft' => ['submitted'],
            'submitted' => ['approved', 'rejected'],
            'approved' => ['cancelled'],
            'rejected' => ['draft'],
        ],
        'goods_receive_note' => [
            'draft' => ['received'],
            'received' => ['approved', 'rejected'],
            'approved' => ['invoiced'],
            'rejected' => ['draft'],
        ],
        'sales_order' => [
            'draft' => ['confirmed'],
            'confirmed' => ['shipped', 'cancelled'],
            'shipped' => ['delivered'],
            'delivered' => ['invoiced'],
            'cancelled' => [],
        ],
    ];

    public function isValidTransition(string $module, string $from, string $to): bool
    {
        if (!isset($this->statusTransitions[$module])) {
            return false;
        }

        $validTransitions = $this->statusTransitions[$module][$from] ?? [];
        return in_array($to, $validTransitions);
    }

    public function getValidNextStatuses(string $module, string $current): array
    {
        return $this->statusTransitions[$module][$current] ?? [];
    }

    public function getStatusType(string $module, string $code): ?StatusType
    {
        return StatusType::where('module', $module)
                         ->where('status_code', $code)
                         ->first();
    }

    public function recordStatusChange($entity, string $newStatus, ?string $reason = null): bool
    {
        if ($entity->status !== $newStatus) {
            $entity->previous_status = $entity->status;
            $entity->status = $newStatus;
            return $entity->save();
        }
        return false;
    }
}
