import React from 'react';
import { Box, Card, CardContent, Grid, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '../components/PageHeader';

const items = [
    { item: 'Item-01', batch: 'B-001', system: 100, physical: 98, variance: -2 },
    { item: 'Item-02', batch: 'B-002', system: 15, physical: 17, variance: 2 },
];

const StockAdjustmentPage = () => {
    return (
        <Box>
            <PageHeader title="Create Stock Adjustment" breadcrumbs={['Inventory', 'Stock Adjustments']} />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Adjustment Number" placeholder="ADJ-____" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth type="date" label="Adjustment Date" InputLabelProps={{ shrink: true }} />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Warehouse" placeholder="WH-A" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Reason" placeholder="Physical Count" />
                        </Grid>
                    </Grid>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 4 }}>
                        <Typography variant="h3">Items to Adjust</Typography>
                        <Button startIcon={<AddIcon />} variant="outlined">Add Item</Button>
                    </Box>
                    <Table size="small" sx={{ mt: 1 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Item</TableCell>
                                <TableCell>Batch</TableCell>
                                <TableCell>System</TableCell>
                                <TableCell>Physical</TableCell>
                                <TableCell>Variance</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {items.map((row, index) => (
                                <TableRow key={index}>
                                    <TableCell>{row.item}</TableCell>
                                    <TableCell>{row.batch}</TableCell>
                                    <TableCell>{row.system}</TableCell>
                                    <TableCell>{row.physical}</TableCell>
                                    <TableCell>
                                        <Typography color={row.variance < 0 ? 'error' : 'success.main'}>
                                            {row.variance}
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Box sx={{ mt: 2 }}>
                        <TextField fullWidth label="Notes" multiline rows={2} placeholder="Annual physical count - minor variance" />
                    </Box>

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button variant="text">Cancel</Button>
                        <Button variant="outlined">Save Draft</Button>
                        <Button variant="contained">Approve</Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default StockAdjustmentPage;
