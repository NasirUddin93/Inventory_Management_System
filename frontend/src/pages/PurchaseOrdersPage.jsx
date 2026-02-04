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
    InputAdornment,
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
    Grid,
    CircularProgress,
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
import { purchaseService } from '../services/purchaseService';

export default function PurchaseOrdersPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [purchaseOrders, setPurchaseOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedPO, setSelectedPO] = useState(null);
    const [approveDialogOpen, setApproveDialogOpen] = useState(false);

    // Load purchase orders
    useEffect(() => {
        loadPurchaseOrders();
    }, []);

    // Filter orders when search or filter changes
    useEffect(() => {
        let filtered = purchaseOrders;

        if (searchText) {
            filtered = filtered.filter((po) =>
                po.po_number.toLowerCase().includes(searchText.toLowerCase()) ||
                po.supplier_name?.toLowerCase().includes(searchText.toLowerCase())
            );
        }

        if (statusFilter) {
            filtered = filtered.filter((po) => po.status === statusFilter);
        }

        setFilteredOrders(filtered);
    }, [purchaseOrders, searchText, statusFilter]);

    const loadPurchaseOrders = async () => {
        try {
            setLoading(true);
            const data = await purchaseService.getPurchaseOrders();
            // Mock data if API returns empty
            if (!data || data.length === 0) {
                setPurchaseOrders([
                    {
                        id: 1,
                        po_number: 'PO-2026-001',
                        supplier_name: 'Tech Supplies Ltd',
                        warehouse: 'Main WH',
                        order_date: '2026-02-01',
                        total_amount: 50000,
                        status: 'Draft',
                    },
                    {
                        id: 2,
                        po_number: 'PO-2026-002',
                        supplier_name: 'Office Solutions',
                        warehouse: 'Branch A',
                        order_date: '2026-01-28',
                        total_amount: 30000,
                        status: 'Approved',
                    },
                    {
                        id: 3,
                        po_number: 'PO-2026-003',
                        supplier_name: 'Tech Supplies Ltd',
                        warehouse: 'Main WH',
                        order_date: '2026-01-20',
                        total_amount: 75000,
                        status: 'Received',
                    },
                ]);
            } else {
                // Transform API data to match expected format
                const transformedData = data.map(po => ({
                    ...po,
                    supplier_name: po.supplier?.name_en || po.supplier?.name || 'N/A',
                    warehouse: po.warehouse?.name || 'N/A',
                    order_date: po.po_date || po.order_date,
                    total_amount: po.total_amount || 0,
                }));
                setPurchaseOrders(transformedData);
            }
        } catch (error) {
            toast.error('Failed to load purchase orders');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        try {
            await purchaseService.deletePurchaseOrder(selectedPO.id);
            toast.success('Purchase order deleted successfully');
            setPurchaseOrders(purchaseOrders.filter((po) => po.id !== selectedPO.id));
            setDeleteDialogOpen(false);
        } catch (error) {
            toast.error('Failed to delete purchase order');
        }
    };

    const handleApprove = async () => {
        try {
            setLoading(true);
            await purchaseService.approvePurchaseOrder(selectedPO.id);
            toast.success('Purchase order approved successfully');
            loadPurchaseOrders();
            setApproveDialogOpen(false);
        } catch (error) {
            toast.error('Failed to approve purchase order');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            Draft: 'default',
            Approved: 'success',
            Received: 'info',
            Cancelled: 'error',
        };
        return colors[status] || 'default';
    };

    const formatAmount = (amount) => {
        return (amount || 0).toLocaleString('bn-BD', {
            style: 'currency',
            currency: 'BDT',
            maximumFractionDigits: 0,
        });
    };

    return (
        <Box>
            <PageHeader
                title="Purchase Orders"
                breadcrumbs={[{ label: 'Purchase Orders' }]}
            />

            <Grid container spacing={3}>
                {/* Filters */}
                <Grid item xs={12}>
                    <Card>
                        <CardContent>
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4}>
                                    <TextField
                                        fullWidth
                                        placeholder="Search by PO # or Supplier"
                                        value={searchText}
                                        onChange={(e) => setSearchText(e.target.value)}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <SearchIcon />
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6} md={4}>
                                    <Select
                                        fullWidth
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                        displayEmpty
                                    >
                                        <MenuItem value="">All Status</MenuItem>
                                        <MenuItem value="Draft">Draft</MenuItem>
                                        <MenuItem value="Approved">Approved</MenuItem>
                                        <MenuItem value="Received">Received</MenuItem>
                                        <MenuItem value="Cancelled">Cancelled</MenuItem>
                                    </Select>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} display="flex" gap={1}>
                                    <Button
                                        variant="contained"
                                        startIcon={<AddIcon />}
                                        onClick={() => navigate('/purchase-orders/new')}
                                        fullWidth
                                    >
                                        New PO
                                    </Button>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Table */}
                <Grid item xs={12}>
                    <Card>
                        <CardContent>
                            {loading ? (
                                <Box display="flex" justifyContent="center" p={4}>
                                    <CircularProgress />
                                </Box>
                            ) : (
                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                                <TableCell>PO #</TableCell>
                                                <TableCell>Supplier</TableCell>
                                                <TableCell>Warehouse</TableCell>
                                                <TableCell>Order Date</TableCell>
                                                <TableCell align="right">Amount</TableCell>
                                                <TableCell>Status</TableCell>
                                                <TableCell align="center">Actions</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {filteredOrders.length === 0 ? (
                                                <TableRow>
                                                    <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                                                        No purchase orders found
                                                    </TableCell>
                                                </TableRow>
                                            ) : (
                                                filteredOrders.map((po) => (
                                                    <TableRow key={po.id} hover>
                                                        <TableCell sx={{ fontWeight: 'bold' }}>
                                                            {po.po_number}
                                                        </TableCell>
                                                        <TableCell>{po.supplier_name}</TableCell>
                                                        <TableCell>{po.warehouse}</TableCell>
                                                        <TableCell>{po.order_date}</TableCell>
                                                        <TableCell align="right">
                                                            {formatAmount(po.total_amount)}
                                                        </TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={po.status}
                                                                color={getStatusColor(po.status)}
                                                                size="small"
                                                            />
                                                        </TableCell>
                                                        <TableCell align="center">
                                                            <IconButton
                                                                size="small"
                                                                onClick={() => navigate(`/purchase-orders/${po.id}/edit`)}
                                                                title="Edit"
                                                            >
                                                                <EditIcon fontSize="small" />
                                                            </IconButton>
                                                            <IconButton
                                                                size="small"
                                                                onClick={() => {
                                                                    setSelectedPO(po);
                                                                    if (po.status === 'Draft') {
                                                                        setApproveDialogOpen(true);
                                                                    } else {
                                                                        navigate(`/goods-receive?po_id=${po.id}`);
                                                                    }
                                                                }}
                                                                title={po.status === 'Draft' ? 'Approve' : 'Receive'}
                                                            >
                                                                {po.status === 'Draft' ? (
                                                                    <CheckCircleIcon fontSize="small" />
                                                                ) : (
                                                                    <VisibilityIcon fontSize="small" />
                                                                )}
                                                            </IconButton>
                                                            <IconButton
                                                                size="small"
                                                                onClick={() => {
                                                                    setSelectedPO(po);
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
                            )}
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Approve Dialog */}
            <Dialog open={approveDialogOpen} onClose={() => setApproveDialogOpen(false)}>
                <DialogTitle>Approve Purchase Order</DialogTitle>
                <DialogContent>
                    Are you sure you want to approve <strong>{selectedPO?.po_number}</strong>?
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setApproveDialogOpen(false)}>Cancel</Button>
                    <Button
                        onClick={handleApprove}
                        variant="contained"
                        disabled={loading}
                    >
                        {loading ? <CircularProgress size={24} /> : 'Approve'}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Dialog */}
            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Delete Purchase Order</DialogTitle>
                <DialogContent>
                    Are you sure you want to delete <strong>{selectedPO?.po_number}</strong>?
                    This action cannot be undone.
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button
                        onClick={handleDelete}
                        variant="contained"
                        color="error"
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
