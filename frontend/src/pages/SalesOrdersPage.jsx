import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import {
    Box,
    Button,
    Card,
    CardContent,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    MenuItem,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Chip,
    CircularProgress,
    Paper,
} from '@mui/material';
import {
    Add as AddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    CheckCircle as CheckCircleIcon,
    Visibility as VisibilityIcon,
    Search as SearchIcon,
} from '@mui/icons-material';
import PageHeader from '../components/PageHeader';
import { salesService } from '../services/salesService';

export default function SalesOrdersPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [salesOrders, setSalesOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedSO, setSelectedSO] = useState(null);

    useEffect(() => {
        loadSalesOrders();
    }, []);

    useEffect(() => {
        let filtered = salesOrders;

        if (searchText) {
            filtered = filtered.filter((so) =>
                (so.so_number || '').toLowerCase().includes(searchText.toLowerCase()) ||
                (so.customer_name || so.customer?.name_en || '').toLowerCase().includes(searchText.toLowerCase())
            );
        }

        if (statusFilter) {
            filtered = filtered.filter((so) => so.status === statusFilter);
        }

        setFilteredOrders(filtered);
    }, [salesOrders, searchText, statusFilter]);

    const loadSalesOrders = async () => {
        try {
            setLoading(true);
            const data = await salesService.getSalesOrders();
            setSalesOrders(Array.isArray(data) ? data : data?.data || []);
        } catch (error) {
            toast.error('Failed to load sales orders');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!selectedSO) return;
        try {
            setLoading(true);
            await salesService.deleteSalesOrder(selectedSO.id);
            toast.success('Sales order deleted successfully');
            setDeleteDialogOpen(false);
            setSelectedSO(null);
            loadSalesOrders();
        } catch (error) {
            toast.error('Failed to delete sales order');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const statusMap = {
            'Draft': 'default',
            'Confirmed': 'info',
            'Delivered': 'success',
            'Cancelled': 'error',
        };
        return statusMap[status] || 'default';
    };

    return (
        <Box>
            <PageHeader
                title="Sales Orders"
                subtitle="Manage customer sales orders"
                actions={
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => navigate('/sales-orders/new')}
                    >
                        New Sales Order
                    </Button>
                }
            />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                        <TextField
                            fullWidth
                            placeholder="Search by SO number or customer..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            InputProps={{
                                startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                            }}
                        />
                        <Select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            displayEmpty
                            sx={{ minWidth: 150 }}
                        >
                            <MenuItem value="">All Status</MenuItem>
                            <MenuItem value="Draft">Draft</MenuItem>
                            <MenuItem value="Confirmed">Confirmed</MenuItem>
                            <MenuItem value="Delivered">Delivered</MenuItem>
                            <MenuItem value="Cancelled">Cancelled</MenuItem>
                        </Select>
                    </Box>

                    <TableContainer component={Paper}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>SO Number</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Customer</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Total Amount</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }} align="center">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                                            <CircularProgress size={40} />
                                        </TableCell>
                                    </TableRow>
                                ) : filteredOrders.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                                            No sales orders found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredOrders.map((so) => (
                                        <TableRow key={so.id} hover>
                                            <TableCell>{so.so_number || so.order_number || '-'}</TableCell>
                                            <TableCell>{so.customer_name || so.customer?.name_en || '-'}</TableCell>
                                            <TableCell>{so.order_date ? new Date(so.order_date).toLocaleDateString() : '-'}</TableCell>
                                            <TableCell>
                                                {so.total_amount ? `BDT ${so.total_amount.toFixed(2)}` : '-'}
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={so.status || 'Draft'}
                                                    color={getStatusColor(so.status)}
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => navigate(`/sales-orders/${so.id}/edit`)}
                                                    title="Edit"
                                                >
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => navigate(`/sales-orders/${so.id}`)}
                                                    title="View"
                                                >
                                                    <VisibilityIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => {
                                                        setSelectedSO(so);
                                                        setDeleteDialogOpen(true);
                                                    }}
                                                    title="Delete"
                                                    color="error"
                                                >
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </CardContent>
            </Card>

            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Delete Sales Order</DialogTitle>
                <DialogContent>
                    Are you sure you want to delete <strong>{selectedSO?.so_number || selectedSO?.order_number}</strong>?
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
