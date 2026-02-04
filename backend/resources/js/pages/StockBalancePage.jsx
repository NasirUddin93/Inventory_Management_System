import React from 'react';
import { Box, Card, CardContent, Table, TableBody, TableCell, TableHead, TableRow, TextField, Tooltip, Typography } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import PageHeader from '../components/PageHeader';

const rows = [
    { item: 'Item-01', wh: 'WH-A', onHand: 100, reserved: 20, available: 80, reorder: 50, lock: 'Reserved by SO-1001' },
    { item: 'Item-02', wh: 'WH-A', onHand: 8, reserved: 5, available: 3, reorder: 10, lock: 'Reserved by SO-1005' },
    { item: 'Item-03', wh: 'WH-B', onHand: 50, reserved: 0, available: 50, reorder: 20, lock: null },
];

const StockBalancePage = () => {
    return (
        <Box>
            <PageHeader title="Stock Balance" breadcrumbs={['Inventory', 'Stock Balance']} />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                        <TextField size="small" label="Warehouse" />
                        <TextField size="small" label="Category" />
                        <TextField size="small" label="Item" />
                    </Box>
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>Item</TableCell>
                                <TableCell>WH</TableCell>
                                <TableCell>On Hand</TableCell>
                                <TableCell>Reserved</TableCell>
                                <TableCell>Avail</TableCell>
                                <TableCell>Reorder</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rows.map((row, index) => (
                                <TableRow key={index}>
                                    <TableCell>{row.item}</TableCell>
                                    <TableCell>{row.wh}</TableCell>
                                    <TableCell>{row.onHand}</TableCell>
                                    <TableCell>
                                        {row.reserved}{' '}
                                        {row.lock && (
                                            <Tooltip title={row.lock}>
                                                <LockIcon fontSize="small" sx={{ ml: 0.5 }} />
                                            </Tooltip>
                                        )}
                                    </TableCell>
                                    <TableCell>{row.available}</TableCell>
                                    <TableCell>
                                        <Typography color={row.available < row.reorder ? 'error' : 'text.primary'}>
                                            {row.reorder}
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </Box>
    );
};

export default StockBalancePage;
