import React from 'react';
import { Box, Card, CardContent, Grid, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '../components/PageHeader';

const lineItems = [
    { item: 'Item-01', available: 100, qty: 20, price: 300, vat: '15%', vatAmount: 900, total: 6900 },
];

const SalesOrdersPage = () => {
    return (
        <Box>
            <PageHeader title="Create Sales Order" breadcrumbs={['Sales', 'Create SO']} />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="SO Number" placeholder="SO-____" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Customer" placeholder="Select..." />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Warehouse" placeholder="Select..." />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth type="date" label="SO Date" InputLabelProps={{ shrink: true }} />
                        </Grid>
                    </Grid>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 4 }}>
                        <Typography variant="h3">Line Items</Typography>
                        <Button startIcon={<AddIcon />} variant="outlined">Add Item</Button>
                    </Box>
                    <Table size="small" sx={{ mt: 1 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Item</TableCell>
                                <TableCell>Avail</TableCell>
                                <TableCell>Qty</TableCell>
                                <TableCell>Price</TableCell>
                                <TableCell>VAT%</TableCell>
                                <TableCell>VAT Amt</TableCell>
                                <TableCell>Total</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {lineItems.map((row, index) => (
                                <TableRow key={index}>
                                    <TableCell>{row.item}</TableCell>
                                    <TableCell>{row.available}</TableCell>
                                    <TableCell>{row.qty}</TableCell>
                                    <TableCell>{row.price}</TableCell>
                                    <TableCell>{row.vat}</TableCell>
                                    <TableCell>{row.vatAmount}</TableCell>
                                    <TableCell>{row.total}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Box>
                            <Typography variant="body2">Subtotal: ৳6,000.00</Typography>
                            <Typography variant="body2">VAT: ৳900.00</Typography>
                            <Typography variant="h3">Total: ৳6,900.00</Typography>
                        </Box>
                    </Box>

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button variant="text">Cancel</Button>
                        <Button variant="outlined">Save</Button>
                        <Button variant="contained">Save & Confirm</Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default SalesOrdersPage;
