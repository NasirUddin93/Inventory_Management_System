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
    Visibility as VisibilityIcon,
    Search as SearchIcon,
} from '@mui/icons-material';
import PageHeader from '../components/PageHeader';
import { salesService } from '../services/salesService';

export default function DeliveryNotesPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [deliveryNotes, setDeliveryNotes] = useState([]);
    const [filteredNotes, setFilteredNotes] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedDN, setSelectedDN] = useState(null);

    useEffect(() => {
        loadDeliveryNotes();
    }, []);

    useEffect(() => {
        let filtered = deliveryNotes;

        if (searchText) {
            filtered = filtered.filter((dn) =>
                (dn.dn_number || '').toLowerCase().includes(searchText.toLowerCase()) ||
                (dn.so_number || '').toLowerCase().includes(searchText.toLowerCase()) ||
                (dn.customer_name || dn.customer?.name_en || '').toLowerCase().includes(searchText.toLowerCase())
            );
        }

        if (statusFilter) {
            filtered = filtered.filter((dn) => dn.status === statusFilter);
        }

        setFilteredNotes(filtered);
    }, [deliveryNotes, searchText, statusFilter]);

    const loadDeliveryNotes = async () => {
        try {
            setLoading(true);
            const data = await salesService.getDeliveryNotes();
            setDeliveryNotes(Array.isArray(data) ? data : data?.data || []);
        } catch (error) {
            toast.error('Failed to load delivery notes');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!selectedDN) return;
        try {
            setLoading(true);
            await salesService.deleteDeliveryNote(selectedDN.id);
            toast.success('Delivery note deleted successfully');
            setDeleteDialogOpen(false);
            setSelectedDN(null);
            loadDeliveryNotes();
        } catch (error) {
            toast.error('Failed to delete delivery note');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const statusMap = {
            'Draft': 'default',
            'Packed': 'warning',
            'Delivered': 'success',
            'Cancelled': 'error',
        };
        return statusMap[status] || 'default';
    };

    return (
        <Box>
            <PageHeader
                title="Delivery Notes"
                subtitle="Manage customer deliveries"
                actions={
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => navigate('/delivery-notes/new')}
                    >
                        New Delivery Note
                    </Button>
                }
            />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                        <TextField
                            fullWidth
                            placeholder="Search by DN or SO number..."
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
                            <MenuItem value="Packed">Packed</MenuItem>
                            <MenuItem value="Delivered">Delivered</MenuItem>
                            <MenuItem value="Cancelled">Cancelled</MenuItem>
                        </Select>
                    </Box>

                    <TableContainer component={Paper}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>DN Number</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>SO Reference</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Customer</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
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
                                ) : filteredNotes.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                                            No delivery notes found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredNotes.map((dn) => (
                                        <TableRow key={dn.id} hover>
                                            <TableCell>{dn.dn_number || '-'}</TableCell>
                                            <TableCell>{dn.so_number || '-'}</TableCell>
                                            <TableCell>{dn.customer_name || dn.customer?.name_en || '-'}</TableCell>
                                            <TableCell>{dn.delivery_date ? new Date(dn.delivery_date).toLocaleDateString() : '-'}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={dn.status || 'Draft'}
                                                    color={getStatusColor(dn.status)}
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => navigate(`/delivery-notes/${dn.id}/edit`)}
                                                    title="Edit"
                                                >
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => navigate(`/delivery-notes/${dn.id}`)}
                                                    title="View"
                                                >
                                                    <VisibilityIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => {
                                                        setSelectedDN(dn);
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
                <DialogTitle>Delete Delivery Note</DialogTitle>
                <DialogContent>
                    Are you sure you want to delete <strong>{selectedDN?.dn_number}</strong>?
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
