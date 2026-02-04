import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Alert,
    CircularProgress,
    Skeleton,
} from '@mui/material';
import {
    Inventory as InventoryIcon,
    ShoppingCart as ShoppingCartIcon,
    Warning as WarningIcon,
    AttachMoney as MoneyIcon,
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { toast } from 'react-toastify';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { dashboardService } from '../services/dashboardService';

export default function DashboardPage() {
    const { t } = useTranslation();

    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalItems: 0,
        pendingOrders: 0,
        lowStock: 0,
        stockValue: 0,
    });
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [warehouseStockData, setWarehouseStockData] = useState([]);
    const [lowStockItems, setLowStockItems] = useState([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                const [statsData, transactionsData, warehouseData, lowStockData] = await Promise.all([
                    dashboardService.getStats(),
                    dashboardService.getRecentTransactions(10),
                    dashboardService.getWarehouseStock(),
                    dashboardService.getLowStockItems(5),
                ]);

                setStats({
                    totalItems: statsData.total_items || 0,
                    pendingOrders: statsData.pending_orders || 0,
                    lowStock: statsData.low_stock_count || 0,
                    stockValue: new Intl.NumberFormat('bn-BD', {
                        style: 'currency',
                        currency: 'BDT',
                        maximumFractionDigits: 0,
                    }).format(statsData.stock_value || 0),
                });

                setRecentTransactions(transactionsData || []);
                setWarehouseStockData(warehouseData || []);
                setLowStockItems(lowStockData || []);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
                toast.error('Failed to load dashboard data');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const getStatusColor = (status) => {
        const colors = {
            'Approved': 'success',
            'Pending': 'warning',
            'Draft': 'default',
            'Received': 'info',
            'Packed': 'primary',
            'Confirmed': 'success',
        };
        return colors[status] || 'default';
    };

    const formatAmount = (amount) => {
        return new Intl.NumberFormat('bn-BD', {
            style: 'currency',
            currency: 'BDT',
            maximumFractionDigits: 0,
        }).format(amount || 0);
    };

    if (loading) {
        return (
            <Box>
                <PageHeader
                    title={t('dashboard.title')}
                    breadcrumbs={[{ label: t('dashboard.title') }]}
                />
                <Grid container spacing={3} sx={{ mb: 3 }}>
                    {[1, 2, 3, 4].map((i) => (
                        <Grid item xs={12} sm={6} md={3} key={i}>
                            <Skeleton variant="rectangular" height={120} />
                        </Grid>
                    ))}
                </Grid>
                <Box display="flex" justifyContent="center" p={4}>
                    <CircularProgress />
                </Box>
            </Box>
        );
    }

    return (
        <Box>
            <PageHeader
                title={t('dashboard.title')}
                breadcrumbs={[{ label: t('dashboard.title') }]}
            />

            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title={t('dashboard.totalItems')}
                        value={stats.totalItems}
                        icon={<InventoryIcon />}
                        color="primary"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title={t('dashboard.pendingOrders')}
                        value={stats.pendingOrders}
                        icon={<ShoppingCartIcon />}
                        color="warning"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title={t('dashboard.lowStock')}
                        value={stats.lowStock}
                        icon={<WarningIcon />}
                        color="error"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title={t('dashboard.stockValue')}
                        value={stats.stockValue}
                        icon={<MoneyIcon />}
                        color="success"
                    />
                </Grid>
            </Grid>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                {t('dashboard.warehouseStock')}
                            </Typography>
                            {warehouseStockData.length > 0 ? (
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={warehouseStockData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="warehouse" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="stock" fill="#2196F3" name="Stock Quantity" />
                                    </BarChart>
                                </ResponsiveContainer>
                            ) : (
                                <Typography variant="body2" color="text.secondary" textAlign="center" py={4}>
                                    No warehouse data available
                                </Typography>
                            )}
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                {t('dashboard.lowStockAlerts')}
                            </Typography>
                            {lowStockItems.length === 0 ? (
                                <Typography variant="body2" color="text.secondary">
                                    No low stock items
                                </Typography>
                            ) : (
                                lowStockItems.map((item, index) => (
                                    <Alert key={index} severity="warning" sx={{ mb: 1 }}>
                                        <Typography variant="body2" fontWeight="bold">
                                            {item.item}
                                        </Typography>
                                        <Typography variant="caption">
                                            Current: {item.current} {item.unit} / Min: {item.min} {item.unit}
                                        </Typography>
                                    </Alert>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                {t('dashboard.recentTransactions')}
                            </Typography>
                            <TableContainer>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>ID</TableCell>
                                            <TableCell>Type</TableCell>
                                            <TableCell>Party</TableCell>
                                            <TableCell>Date</TableCell>
                                            <TableCell align="right">Amount</TableCell>
                                            <TableCell>Status</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {recentTransactions.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={6} align="center">
                                                    <Typography variant="body2" color="text.secondary">
                                                        No recent transactions
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            recentTransactions.map((transaction) => (
                                                <TableRow key={transaction.id}>
                                                    <TableCell>{transaction.id}</TableCell>
                                                    <TableCell>{transaction.type}</TableCell>
                                                    <TableCell>{transaction.party}</TableCell>
                                                    <TableCell>{transaction.date}</TableCell>
                                                    <TableCell align="right">{formatAmount(transaction.amount)}</TableCell>
                                                    <TableCell>
                                                        <Chip
                                                            label={transaction.status}
                                                            color={getStatusColor(transaction.status)}
                                                            size="small"
                                                        />
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
