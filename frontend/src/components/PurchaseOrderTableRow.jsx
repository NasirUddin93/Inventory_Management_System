import React, { memo } from 'react';
import { TableCell, TableRow, Chip, IconButton, Box } from '@mui/material';
import {
    Edit as EditIcon,
    Delete as DeleteIcon,
    CheckCircle as CheckCircleIcon,
    Visibility as VisibilityIcon,
} from '@mui/icons-material';

// Memoized table row component for purchase orders
const PurchaseOrderTableRow = memo(function PurchaseOrderTableRow({
    order,
    onEdit,
    onDelete,
    onApprove,
    onView,
}) {
    const getStatusColor = (status) => {
        const statusMap = {
            Draft: 'warning',
            Approved: 'success',
            Pending: 'info',
            Completed: 'success',
            Cancelled: 'error',
        };
        return statusMap[status] || 'default';
    };

    const getStatusLabel = (status) => {
        const labels = {
            Draft: 'Draft',
            Approved: 'Approved',
            Pending: 'Pending',
            Completed: 'Completed',
            Cancelled: 'Cancelled',
        };
        return labels[status] || status;
    };

    return (
        <TableRow
            key={order.id}
            hover
            sx={{
                '&:hover': {
                    backgroundColor: 'action.hover',
                },
            }}
        >
            <TableCell sx={{ fontWeight: 500 }}>{order.po_number}</TableCell>
            <TableCell>{order.supplier_name}</TableCell>
            <TableCell>{order.warehouse || 'N/A'}</TableCell>
            <TableCell>
                {new Date(order.order_date).toLocaleDateString('en-BD', {
                    year: 'numeric',
                    month: 'short',
                    day: '2-digit',
                })}
            </TableCell>
            <TableCell align="right">
                ৳ {parseFloat(order.total_amount || 0).toLocaleString('en-BD')}
            </TableCell>
            <TableCell>
                <Chip
                    label={getStatusLabel(order.status)}
                    color={getStatusColor(order.status)}
                    size="small"
                    variant="outlined"
                />
            </TableCell>
            <TableCell align="right">
                <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end' }}>
                    <IconButton
                        size="small"
                        onClick={() => onView(order.id)}
                        title="View"
                        aria-label={`View purchase order ${order.po_number}`}
                    >
                        <VisibilityIcon fontSize="small" />
                    </IconButton>
                    {order.status === 'Draft' && (
                        <>
                            <IconButton
                                size="small"
                                onClick={() => onEdit(order.id)}
                                title="Edit"
                                aria-label={`Edit purchase order ${order.po_number}`}
                            >
                                <EditIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                                size="small"
                                onClick={() => onApprove(order.id)}
                                title="Approve"
                                aria-label={`Approve purchase order ${order.po_number}`}
                            >
                                <CheckCircleIcon fontSize="small" />
                            </IconButton>
                        </>
                    )}
                    <IconButton
                        size="small"
                        onClick={() => onDelete(order.id)}
                        title="Delete"
                        aria-label={`Delete purchase order ${order.po_number}`}
                        color="error"
                    >
                        <DeleteIcon fontSize="small" />
                    </IconButton>
                </Box>
            </TableCell>
        </TableRow>
    );
});

PurchaseOrderTableRow.displayName = 'PurchaseOrderTableRow';

export default PurchaseOrderTableRow;
