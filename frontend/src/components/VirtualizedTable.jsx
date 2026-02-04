import React, { memo } from 'react';
import { FixedSizeList } from 'react-window';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Box,
    Paper,
} from '@mui/material';

/**
 * Virtualized Table Component
 * Uses react-window for efficient rendering of large datasets
 * Only renders visible rows, dramatically improving performance
 */
const VirtualizedTable = memo(function VirtualizedTable({
    columns,
    rows,
    rowHeight = 52,
    maxHeight = 600,
    onRowClick,
    renderRow,
}) {
    const itemCount = rows.length;

    // Virtualized row renderer
    const Row = ({ index, style }) => {
        const row = rows[index];

        return (
            <Box style={style}>
                {renderRow ? (
                    renderRow(row, index)
                ) : (
                    <TableRow
                        hover
                        onClick={() => onRowClick && onRowClick(row)}
                        sx={{ cursor: onRowClick ? 'pointer' : 'default' }}
                    >
                        {columns.map((column) => (
                            <TableCell key={column.id} align={column.align || 'left'}>
                                {column.render
                                    ? column.render(row[column.id], row)
                                    : row[column.id]}
                            </TableCell>
                        ))}
                    </TableRow>
                )}
            </Box>
        );
    };

    return (
        <Paper>
            <Table size="small" stickyHeader>
                <TableHead>
                    <TableRow sx={{ backgroundColor: 'action.hover' }}>
                        {columns.map((column) => (
                            <TableCell
                                key={column.id}
                                align={column.align || 'left'}
                                sx={{ fontWeight: 600, backgroundColor: 'action.hover' }}
                            >
                                {column.label}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
            </Table>

            <Box sx={{ height: maxHeight, overflow: 'auto' }}>
                {itemCount > 0 ? (
                    <FixedSizeList
                        height={maxHeight}
                        itemCount={itemCount}
                        itemSize={rowHeight}
                        width="100%"
                    >
                        {Row}
                    </FixedSizeList>
                ) : (
                    <Box
                        sx={{
                            height: maxHeight,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'text.secondary',
                        }}
                    >
                        No data available
                    </Box>
                )}
            </Box>
        </Paper>
    );
});

VirtualizedTable.displayName = 'VirtualizedTable';

export default VirtualizedTable;
