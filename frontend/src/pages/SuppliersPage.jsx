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

export default function SuppliersPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [suppliers, setSuppliers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedSupplier, setSelectedSupplier] = useState(null);

    useEffect(() => {
        loadSuppliers();
    }, []);

    const loadSuppliers = async () => {
        try {
            setLoading(true);
            const data = await masterService.getSuppliers();
            setSuppliers(Array.isArray(data) ? data : []);
        } catch (error) {
            toast.error('Failed to load suppliers');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredSuppliers = suppliers.filter(sup =>
        (sup.name_en || sup.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (sup.contact_person || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (sup.email || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = async () => {
        if (!selectedSupplier) return;
        try {
            setLoading(true);
            await masterService.deleteSupplier(selectedSupplier.id);
            toast.success('Supplier deleted successfully');
            setDeleteDialogOpen(false);
            setSelectedSupplier(null);
            loadSuppliers();
        } catch (error) {
            toast.error('Failed to delete supplier');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title="Suppliers"
                subtitle="Manage supplier information"
                actions={
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => navigate('/suppliers/new')}
                    >
                        New Supplier
                    </Button>
                }
            />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <TextField
                        fullWidth
                        placeholder="Search by name, contact, or email..."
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
                                    <TableCell sx={{ fontWeight: 'bold' }}>Supplier Name</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Contact Person</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Phone</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }} align="center">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                                            <CircularProgress size={40} />
                                        </TableCell>
                                    </TableRow>
                                ) : filteredSuppliers.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                                            No suppliers found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredSuppliers.map((sup) => (
                                        <TableRow key={sup.id} hover>
                                            <TableCell>{sup.name_en || sup.name || '-'}</TableCell>
                                            <TableCell>{sup.contact_person || '-'}</TableCell>
                                            <TableCell>{sup.email || '-'}</TableCell>
                                            <TableCell>{sup.phone || '-'}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => navigate(`/suppliers/${sup.id}/edit`)}
                                                    title="Edit"
                                                >
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => {
                                                        setSelectedSupplier(sup);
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
                <DialogTitle>Delete Supplier</DialogTitle>
                <DialogContent>
                    Are you sure you want to delete <strong>{selectedSupplier?.name_en}</strong>?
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
