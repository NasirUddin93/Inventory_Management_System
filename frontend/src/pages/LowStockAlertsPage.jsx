import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Box,
    Card,
    CardContent,
    CircularProgress,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';
import PageHeader from '../components/PageHeader';
import { dashboardService } from '../services/dashboardService';

export default function LowStockAlertsPage() {
    const { t } = useTranslation();
    const [loading, setLoading] = useState(false);
    const [items, setItems] = useState([]);

    useEffect(() => {
        const loadLowStock = async () => {
            try {
                setLoading(true);
                const data = await dashboardService.getLowStockItems(50);
                const list = Array.isArray(data) ? data : data?.data || [];
                setItems(list);
            } catch (error) {
                console.error(error);
                setItems([]);
            } finally {
                setLoading(false);
            }
        };

        loadLowStock();
    }, []);

    return (
        <Box>
            <PageHeader title="Low Stock Alerts" subtitle="Items below minimum stock threshold" />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <TableContainer component={Paper}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Item</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>SKU</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Current Qty</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Min Qty</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                                            <CircularProgress size={40} />
                                        </TableCell>
                                    </TableRow>
                                ) : items.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                                            No low stock items found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    items.map((item, index) => (
                                        <TableRow key={item.id || index} hover>
                                            <TableCell>{item.name_en || item.name || '-'}</TableCell>
                                            <TableCell>{item.sku || '-'}</TableCell>
                                            <TableCell>{item.current_stock || item.quantity || '-'}</TableCell>
                                            <TableCell>{item.minimum_stock || item.min_qty || '-'}</TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </CardContent>
            </Card>
        </Box>
    );
}
