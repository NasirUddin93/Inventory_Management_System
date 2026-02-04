import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import {
    Box,
    Button,
    Card,
    CardContent,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    CircularProgress,
} from '@mui/material';
import {
    Add as AddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Search as SearchIcon,
} from '@mui/icons-material';
import PageHeader from '../components/PageHeader';
import { masterService } from '../services/masterService';

export default function WarehousesPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [warehouses, setWarehouses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedWarehouse, setSelectedWarehouse] = useState(null);

    useEffect(() => {
        loadWarehouses();
    }, []);

    const loadWarehouses = async () => {
        try {
            setLoading(true);
            const data = await masterService.getWarehouses();
            setWarehouses(Array.isArray(data) ? data : []);
        } catch (error) {
            toast.error('Failed to load warehouses');
            console.error('Warehouses load error:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredWarehouses = warehouses.filter(wh =>
        (wh.name_en || wh.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (wh.location || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = async () => {
        if (!selectedWarehouse) return;
        try {
            setLoading(true);
            await masterService.deleteWarehouse(selectedWarehouse.id);
            toast.success('Warehouse deleted successfully');
            setDeleteDialogOpen(false);
            setSelectedWarehouse(null);
            loadWarehouses();
        } catch (error) {
            toast.error('Failed to delete warehouse');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title="Warehouses"
                subtitle="Manage warehouse/location information"
                actions={
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => navigate('/warehouses/new')}
                    >
                        New Warehouse
                    </Button>
                }
            />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <TextField
                        fullWidth
                        placeholder="Search by name or location..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                            startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                        }}
                        sx={{ mb: 2 }}
                    />

                    <TableContainer component={Paper}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Location</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Manager</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }} align="center">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                                            <CircularProgress size={40} />
                                        </TableCell>
                                    </TableRow>
                                ) : filteredWarehouses.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                                            No warehouses found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredWarehouses.map((wh) => (
                                        <TableRow key={wh.id} hover>
                                            <TableCell>{wh.name_en || wh.name || '-'}</TableCell>
                                            <TableCell>{wh.location || '-'}</TableCell>
                                            <TableCell>{wh.manager_name || '-'}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => navigate(`/warehouses/${wh.id}/edit`)}
                                                    title="Edit"
                                                >
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => {
                                                        setSelectedWarehouse(wh);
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
                <DialogTitle>Delete Warehouse</DialogTitle>
                <DialogContent>
                    Are you sure you want to delete <strong>{selectedWarehouse?.name_en}</strong>?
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
