import React from 'react';
import { Box, Card, CardContent, Grid, TextField, Typography, Button, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '../components/PageHeader';

const lineItems = [
    { item: 'Item-01', qty: 100, price: 250, vat: '15%', vatAmount: '3,750', total: '28,750' },
    { item: 'Item-02', qty: 50, price: 180, vat: '15%', vatAmount: '1,350', total: '10,350' },
];

const PurchaseOrderFormPage = () => {
    return (
        <Box>
            <PageHeader title="Create Purchase Order" breadcrumbs={['Purchase', 'Create PO']} />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Typography variant="h3" sx={{ mb: 2 }}>Header Information</Typography>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="PO Number" placeholder="PO-____" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Supplier" placeholder="Select..." />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Warehouse" placeholder="Select..." />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth type="date" label="PO Date" InputLabelProps={{ shrink: true }} />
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
                                    <TableCell>{row.qty}</TableCell>
                                    <TableCell>{row.price}</TableCell>
                                    <TableCell>{row.vat}</TableCell>
                                    <TableCell>{row.vatAmount}</TableCell>
                                    <TableCell>{row.total}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Box sx={{ mt: 3 }}>
                        <TextField fullWidth label="Notes" multiline rows={3} placeholder="Optional notes" />
                    </Box>

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Box>
                            <Typography variant="body2">Subtotal: ৳36,000.00</Typography>
                            <Typography variant="body2">VAT: ৳5,400.00</Typography>
                            <Typography variant="h3">Total: ৳41,400.00</Typography>
                        </Box>
                    </Box>

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button variant="text">Cancel</Button>
                        <Button variant="outlined">Save as Draft</Button>
                        <Button variant="contained">Save</Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default PurchaseOrderFormPage;
