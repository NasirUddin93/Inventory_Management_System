import React from 'react';
import { Box, Card, CardContent, Grid, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '../components/PageHeader';

const items = [
    { item: 'Item-01', available: 80, qty: 10, batch: 'Auto/FIFO' },
    { item: 'Item-02', available: 15, qty: 5, batch: 'B-003' },
];

const StockTransferPage = () => {
    return (
        <Box>
            <PageHeader title="Create Stock Transfer" breadcrumbs={['Inventory', 'Stock Transfers']} />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Transfer Number" placeholder="TR-____" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Transfer Date" type="date" InputLabelProps={{ shrink: true }} />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="From Warehouse" placeholder="WH-A" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="To Warehouse" placeholder="WH-B" />
                        </Grid>
                    </Grid>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 4 }}>
                        <Typography variant="h3">Items to Transfer</Typography>
                        <Button startIcon={<AddIcon />} variant="outlined">Add Item</Button>
                    </Box>
                    <Table size="small" sx={{ mt: 1 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Item</TableCell>
                                <TableCell>Available</TableCell>
                                <TableCell>Transfer Qty</TableCell>
                                <TableCell>Batch</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {items.map((row, index) => (
                                <TableRow key={index}>
                                    <TableCell>{row.item}</TableCell>
                                    <TableCell>{row.available}</TableCell>
                                    <TableCell>{row.qty}</TableCell>
                                    <TableCell>{row.batch}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Box sx={{ mt: 2 }}>
                        <TextField fullWidth label="Notes" multiline rows={2} placeholder="Rebalancing stock between warehouses" />
                    </Box>

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button variant="text">Cancel</Button>
                        <Button variant="outlined">Save Draft</Button>
                        <Button variant="contained">Ship Transfer</Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default StockTransferPage;
