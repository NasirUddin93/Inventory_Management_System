import React from 'react';
import { Box, Card, CardContent, Grid, TextField, Typography, Button } from '@mui/material';
import PageHeader from '../components/PageHeader';

const ReportsPage = () => {
    return (
        <Box>
            <PageHeader title="Reports" breadcrumbs={['Reports']} />
            <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                    <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                        <CardContent>
                            <Typography variant="h3">Stock Movement</Typography>
                            <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                <TextField type="date" label="From" InputLabelProps={{ shrink: true }} />
                                <TextField type="date" label="To" InputLabelProps={{ shrink: true }} />
                                <TextField label="Item" placeholder="Item-01" />
                                <TextField label="Warehouse" placeholder="All" />
                            </Box>
                            <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                                <Button variant="contained">Generate</Button>
                                <Button variant="outlined">Export CSV</Button>
                                <Button variant="outlined">Export Excel</Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                        <CardContent>
                            <Typography variant="h3">VAT Summary (NBR)</Typography>
                            <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                <TextField label="Quarter" placeholder="Q1 2026" />
                            </Box>
                            <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                                <Button variant="contained">Generate</Button>
                                <Button variant="outlined">Export Excel</Button>
                                <Button variant="outlined">Export PDF</Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ReportsPage;
