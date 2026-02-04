import React from 'react';
import { Box, Card, CardContent, Grid, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography, Button } from '@mui/material';
import PageHeader from '../components/PageHeader';

const items = [
    { item: 'Item-01', ordered: 100, received: 100, batch: 'B-001', mfg: '', exp: '' },
    { item: 'Item-02', ordered: 50, received: 50, batch: 'B-002', mfg: '', exp: '' },
];

const GrnReceivePage = () => {
    return (
        <Box>
            <PageHeader title="Receive Goods (GRN)" breadcrumbs={['Purchase', 'GRN Receive']} />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="PO Reference" placeholder="PO-1001" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="GRN Number" placeholder="GRN-____" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth type="date" label="Received Date" InputLabelProps={{ shrink: true }} />
                        </Grid>
                    </Grid>

                    <Typography variant="h3" sx={{ mt: 3 }}>Items to Receive</Typography>
                    <Table size="small" sx={{ mt: 1 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Item</TableCell>
                                <TableCell>Ordered</TableCell>
                                <TableCell>Received</TableCell>
                                <TableCell>Batch</TableCell>
                                <TableCell>MFG</TableCell>
                                <TableCell>EXP</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {items.map((row, index) => (
                                <TableRow key={index}>
                                    <TableCell>{row.item}</TableCell>
                                    <TableCell>{row.ordered}</TableCell>
                                    <TableCell>{row.received}</TableCell>
                                    <TableCell>{row.batch}</TableCell>
                                    <TableCell>{row.mfg}</TableCell>
                                    <TableCell>{row.exp}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Box sx={{ mt: 2 }}>
                        <Typography variant="body2">Notes</Typography>
                        <TextField fullWidth multiline rows={2} placeholder="Received in good condition" />
                    </Box>

                    <Box sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: '#F1F5F9' }}>
                        <Typography variant="subtitle2">Stock Impact Preview</Typography>
                        <Typography variant="body2">Before: 50 units</Typography>
                        <Typography variant="body2">Receive: +100 units</Typography>
                        <Typography variant="body2">After: 150 units</Typography>
                    </Box>

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button variant="text">Cancel</Button>
                        <Button variant="contained">Receive & Update Stock</Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default GrnReceivePage;
