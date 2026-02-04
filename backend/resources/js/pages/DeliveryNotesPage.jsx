import React from 'react';
import { Box, Card, CardContent, Grid, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography, Button } from '@mui/material';
import PageHeader from '../components/PageHeader';

const items = [
    { item: 'Item-01', ordered: 20, packed: 0, packNow: 15, batch: 'Auto/FIFO' },
    { item: 'Item-02', ordered: 10, packed: 5, packNow: 5, batch: 'B-002' },
];

const DeliveryNotesPage = () => {
    return (
        <Box>
            <PageHeader title="Pack Delivery Note" breadcrumbs={['Sales', 'Delivery Notes']} />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="SO Reference" placeholder="SO-1001" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="DN Number" placeholder="DN-____" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth type="date" label="Delivery Date" InputLabelProps={{ shrink: true }} />
                        </Grid>
                    </Grid>

                    <Typography variant="h3" sx={{ mt: 3 }}>Items to Pack</Typography>
                    <Table size="small" sx={{ mt: 1 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Item</TableCell>
                                <TableCell>Ordered</TableCell>
                                <TableCell>Packed</TableCell>
                                <TableCell>Pack Now</TableCell>
                                <TableCell>Batch</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {items.map((row, index) => (
                                <TableRow key={index}>
                                    <TableCell>{row.item}</TableCell>
                                    <TableCell>{row.ordered}</TableCell>
                                    <TableCell>{row.packed}</TableCell>
                                    <TableCell>{row.packNow}</TableCell>
                                    <TableCell>{row.batch}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Box sx={{ mt: 2 }}>
                        <TextField fullWidth label="Delivered By" placeholder="Select user" />
                    </Box>

                    <Box sx={{ mt: 2 }}>
                        <TextField fullWidth multiline rows={2} label="Notes" placeholder="Partial delivery - customer request" />
                    </Box>

                    <Box sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: '#F1F5F9' }}>
                        <Typography variant="subtitle2">Stock Impact Preview</Typography>
                        <Typography variant="body2">Before: 20 units</Typography>
                        <Typography variant="body2">Pack: -5 units</Typography>
                        <Typography variant="body2">After: 15 units</Typography>
                    </Box>

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button variant="text">Cancel</Button>
                        <Button variant="contained">Pack & Reduce Stock</Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default DeliveryNotesPage;
