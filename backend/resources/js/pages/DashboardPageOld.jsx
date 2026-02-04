import React from 'react';
import { Box, Card, CardContent, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import InventoryIcon from '@mui/icons-material/Inventory';
import StatCard from '../components/StatCard';
import PageHeader from '../components/PageHeader';

const DashboardPage = () => {
    return (
        <Box>
            <PageHeader
                title="Dashboard"
                subtitle="Overview of inventory and operations"
                breadcrumbs={['Dashboard', 'Overview']}
            />
            <Grid container spacing={2}>
                <Grid item xs={12} md={3}>
                    <StatCard title="Total Items" value="245" icon={<InventoryIcon color="primary" />} />
                </Grid>
                <Grid item xs={12} md={3}>
                    <StatCard title="Pending Orders" value="12" icon={<TrendingUpIcon color="primary" />} />
                </Grid>
                <Grid item xs={12} md={3}>
                    <StatCard title="Low Stock" value="8" icon={<WarningAmberIcon color="warning" />} />
                </Grid>
                <Grid item xs={12} md={3}>
                    <StatCard title="Stock Value" value="৳2.5M" helper="Updated 2 min ago" />
                </Grid>
            </Grid>

            <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={12} md={7}>
                    <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                        <CardContent>
                            <Typography variant="h3">Recent Transactions</Typography>
                            <List>
                                {[
                                    { type: 'GRN', item: 'Item-01', qty: 100, wh: 'WH-A' },
                                    { type: 'SO', item: 'Item-02', qty: 50, wh: 'WH-B' },
                                ].map((row, index) => (
                                    <ListItem key={index} divider>
                                        <ListItemText
                                            primary={`${row.type} • ${row.item}`}
                                            secondary={`Qty ${row.qty} • ${row.wh}`}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={5}>
                    <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                        <CardContent>
                            <Typography variant="h3">Stock by Warehouse</Typography>
                            <Box
                                sx={{
                                    mt: 2,
                                    height: 220,
                                    borderRadius: 2,
                                    border: '1px dashed #CBD5F5',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'text.secondary',
                                }}
                            >
                                Chart placeholder
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Card elevation={0} sx={{ mt: 2, border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Typography variant="h3">Low Stock Alerts</Typography>
                    <List>
                        <ListItem>
                            <ListItemText primary="Item-05" secondary="Only 2 units left in WH-A" />
                        </ListItem>
                        <ListItem>
                            <ListItemText primary="Item-12" secondary="Below reorder level" />
                        </ListItem>
                    </List>
                </CardContent>
            </Card>
        </Box>
    );
};

export default DashboardPage;
