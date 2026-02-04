import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, Table, TableBody, TableCell, TableHead, TableRow, TextField, Tooltip, Typography, CircularProgress, MenuItem } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import { toast } from 'react-toastify';
import PageHeader from '../components/PageHeader';
import { inventoryService } from '../services/inventoryService';
import { masterService } from '../services/masterService';

const StockBalancePage = () => {
    const [stockData, setStockData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [warehouses, setWarehouses] = useState([]);
    const [categories, setCategories] = useState([]);
    const [filters, setFilters] = useState({
        warehouse_id: '',
        category_id: '',
        search: '',
    });

    useEffect(() => {
        loadWarehouses();
        loadCategories();
        loadStockBalance();
    }, []);

    const loadWarehouses = async () => {
        try {
            const data = await masterService.getWarehouses();
            setWarehouses(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Failed to load warehouses:', error);
        }
    };

    const loadCategories = async () => {
        try {
            const data = await masterService.getCategories();
            setCategories(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Failed to load categories:', error);
        }
    };

    const loadStockBalance = async () => {
        try {
            setLoading(true);
            const data = await inventoryService.getStockBalance(filters);
            setStockData(Array.isArray(data) ? data : []);
        } catch (error) {
            toast.error('Failed to load stock balance');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (field, value) => {
        setFilters(prev => ({ ...prev, [field]: value }));
    };

    const handleSearch = () => {
        loadStockBalance();
    };

    return (
        <Box>
            <PageHeader title="Stock Balance" breadcrumbs={['Inventory', 'Stock Balance']} />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                        <TextField 
                            select
                            size="small" 
                            label="Warehouse" 
                            value={filters.warehouse_id}
                            onChange={(e) => handleFilterChange('warehouse_id', e.target.value)}
                            sx={{ minWidth: 200 }}
                        >
                            <MenuItem value="">All Warehouses</MenuItem>
                            {warehouses.map(wh => (
                                <MenuItem key={wh.id} value={wh.id}>{wh.name_en || wh.name}</MenuItem>
                            ))}
                        </TextField>
                        <TextField 
                            select
                            size="small" 
                            label="Category"
                            value={filters.category_id}
                            onChange={(e) => handleFilterChange('category_id', e.target.value)}
                            sx={{ minWidth: 200 }}
                        >
                            <MenuItem value="">All Categories</MenuItem>
                            {categories.map(cat => (
                                <MenuItem key={cat.id} value={cat.id}>{cat.name_en || cat.name}</MenuItem>
                            ))}
                        </TextField>
                        <TextField 
                            size="small" 
                            label="Search Item" 
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            sx={{ minWidth: 200 }}
                        />
                    </Box>

                    {loading ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
                            <CircularProgress />
                        </Box>
                    ) : (
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Item</TableCell>
                                    <TableCell>SKU</TableCell>
                                    <TableCell>Warehouse</TableCell>
                                    <TableCell align="right">On Hand</TableCell>
                                    <TableCell align="right">Reserved</TableCell>
                                    <TableCell align="right">Available</TableCell>
                                    <TableCell align="right">Reorder Level</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {stockData.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                                            <Typography color="text.secondary">No stock data found</Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    stockData.map((row, index) => {
                                        const available = (row.quantity_on_hand || 0) - (row.quantity_reserved || 0);
                                        const reorderLevel = row.item?.reorder_level || 0;
                                        const isLowStock = available < reorderLevel;
                                        
                                        return (
                                            <TableRow key={index}>
                                                <TableCell>{row.item?.name_en || row.item_name || 'N/A'}</TableCell>
                                                <TableCell>{row.item?.sku || 'N/A'}</TableCell>
                                                <TableCell>{row.warehouse?.name_en || row.warehouse_name || 'N/A'}</TableCell>
                                                <TableCell align="right">{row.quantity_on_hand || 0}</TableCell>
                                                <TableCell align="right">
                                                    {row.quantity_reserved || 0}
                                                    {row.quantity_reserved > 0 && (
                                                        <Tooltip title="Reserved for orders">
                                                            <LockIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: 'middle' }} />
                                                        </Tooltip>
                                                    )}
                                                </TableCell>
                                                <TableCell align="right">{available}</TableCell>
                                                <TableCell align="right">
                                                    <Typography color={isLowStock ? 'error' : 'text.primary'}>
                                                        {reorderLevel}
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                )}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </Box>
    );
};

export default StockBalancePage;
