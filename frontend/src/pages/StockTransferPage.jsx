import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'react-toastify';
import {
    Box,
    Card,
    CardContent,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    CircularProgress,
    TableContainer,
    Paper,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import * as Yup from 'yup';
import PageHeader from '../components/PageHeader';
import { masterService } from '../services/masterService';
import { inventoryService } from '../services/inventoryService';
import useBarcodeScan from '../hooks/useBarcodeScan';
import { BarcodeScannerStatus, BarcodeScanDialog } from '../components/BarcodeScannerUI';

const schema = Yup.object().shape({
    from_warehouse_id: Yup.number().required('From warehouse is required'),
    to_warehouse_id: Yup.number().required('To warehouse is required'),
    transfer_number: Yup.string().required('Transfer number is required'),
    transfer_date: Yup.string().nullable(),
    notes: Yup.string().nullable(),
});

const StockTransferPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [warehouses, setWarehouses] = useState([]);
    const [allItems, setAllItems] = useState([]);
    const [transferItems, setTransferItems] = useState([]);
    const [scanDialogOpen, setScanDialogOpen] = useState(false);

    const {
        control,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            from_warehouse_id: '',
            to_warehouse_id: '',
            transfer_number: '',
            transfer_date: new Date().toISOString().split('T')[0],
            notes: '',
        },
    });

    const watchFromWarehouse = watch('from_warehouse_id');

    // Barcode scanner handler
    const handleBarcodeScanned = (barcode) => {
        // Find item by SKU
        const matchedItem = allItems.find(
            (item) => item.sku?.toLowerCase() === barcode.toLowerCase()
        );

        if (matchedItem) {
            // Check if already added
            const existing = transferItems.find((ti) => ti.id === matchedItem.id);
            if (existing) {
                // Increment quantity
                setTransferItems(
                    transferItems.map((ti) =>
                        ti.id === matchedItem.id
                            ? { ...ti, quantity: (ti.quantity || 0) + 1 }
                            : ti
                    )
                );
            } else {
                // Add new item
                setTransferItems([
                    ...transferItems,
                    {
                        id: matchedItem.id,
                        sku: matchedItem.sku,
                        name: matchedItem.name_en || matchedItem.name,
                        quantity: 1,
                    },
                ]);
            }
            toast.success(`Added: ${matchedItem.name_en || matchedItem.name}`);
        } else {
            toast.warning(`Item not found with SKU: ${barcode}`);
        }
    };

    // Initialize barcode scanner
    const { scannedBarcode, isScanning } = useBarcodeScan(handleBarcodeScanned);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [warehouseData, itemData] = await Promise.all([
                    masterService.getWarehouses(),
                    masterService.getItems(),
                ]);
                setWarehouses(Array.isArray(warehouseData) ? warehouseData : []);
                setAllItems(Array.isArray(itemData) ? itemData : []);
            } catch (error) {
                console.error(error);
                toast.error('Failed to load data');
            }
        };

        loadData();
    }, []);

    const onSubmit = async (formData) => {
        try {
            if (transferItems.length === 0) {
                toast.warning('Please add at least one item to transfer');
                return;
            }

            setLoading(true);
            const payload = {
                ...formData,
                items: transferItems.map((item) => ({
                    item_id: item.id,
                    quantity: item.quantity,
                })),
            };

            if (id) {
                await inventoryService.updateStockTransfer(id, payload);
                toast.success('Stock transfer updated successfully');
            } else {
                await inventoryService.createStockTransfer(payload);
                toast.success('Stock transfer created successfully');
            }
            navigate('/stock-transfers');
        } catch (error) {
            toast.error(error.message || 'Failed to save stock transfer');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader 
                title={id ? 'Edit Stock Transfer' : 'Create Stock Transfer'} 
                subtitle={id ? 'Update transfer details' : 'Transfer items between warehouses'}
            />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} md={6}>
                                <Controller
                                    name="transfer_number"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            fullWidth
                                            label="Transfer Number"
                                            placeholder="TR-____"
                                            error={!!errors.transfer_number}
                                            helperText={errors.transfer_number?.message}
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <Controller
                                    name="transfer_date"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            fullWidth
                                            label="Transfer Date"
                                            type="date"
                                            InputLabelProps={{ shrink: true }}
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <Controller
                                    name="from_warehouse_id"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.from_warehouse_id}>
                                            <InputLabel>From Warehouse</InputLabel>
                                            <Select {...field} label="From Warehouse">
                                                <MenuItem value="">- Select -</MenuItem>
                                                {warehouses.map((w) => (
                                                    <MenuItem key={w.id} value={w.id}>
                                                        {w.name_en || w.name}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <Controller
                                    name="to_warehouse_id"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.to_warehouse_id}>
                                            <InputLabel>To Warehouse</InputLabel>
                                            <Select {...field} label="To Warehouse">
                                                <MenuItem value="">- Select -</MenuItem>
                                                {warehouses.filter((w) => w.id !== watchFromWarehouse).map((w) => (
                                                    <MenuItem key={w.id} value={w.id}>
                                                        {w.name_en || w.name}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>
                        </Grid>

                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 4, mb: 2 }}>
                            <Typography variant="h6">Items to Transfer</Typography>
                            <Button 
                                startIcon={<AddIcon />} 
                                variant="outlined"
                                onClick={() => setScanDialogOpen(true)}
                            >
                                Add via Barcode
                            </Button>
                        </Box>

                        {transferItems.length > 0 ? (
                            <TableContainer component={Paper} sx={{ mb: 3 }}>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                            <TableCell sx={{ fontWeight: 'bold' }}>SKU</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>Item Name</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>Quantity</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>Action</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {transferItems.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell>{item.sku}</TableCell>
                                                <TableCell>{item.name}</TableCell>
                                                <TableCell>{item.quantity}</TableCell>
                                                <TableCell>
                                                    <Button
                                                        size="small"
                                                        color="error"
                                                        onClick={() =>
                                                            setTransferItems(
                                                                transferItems.filter((ti) => ti.id !== item.id)
                                                            )
                                                        }
                                                    >
                                                        Remove
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        ) : (
                            <Box sx={{ textAlign: 'center', py: 3, color: 'text.secondary' }}>
                                <Typography>No items added yet. Use barcode scanner or manual entry to add items.</Typography>
                            </Box>
                        )}

                        <Box sx={{ mt: 3 }}>
                            <Controller
                                name="notes"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        fullWidth
                                        label="Notes"
                                        multiline
                                        rows={2}
                                        placeholder="Rebalancing stock between warehouses"
                                    />
                                )}
                            />
                        </Box>

                        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                            <Button variant="text" onClick={() => navigate('/stock-transfers')}>
                                Cancel
                            </Button>
                            <Button type="submit" variant="contained" disabled={loading}>
                                {loading ? <CircularProgress size={24} /> : (id ? 'Update' : 'Create')}
                            </Button>
                        </Box>
                    </form>
                </CardContent>
            </Card>

            {/* Barcode Scanner UI */}
            <BarcodeScannerStatus isScanning={isScanning} lastScanned={scannedBarcode} />
            <BarcodeScanDialog
                open={scanDialogOpen}
                onClose={() => setScanDialogOpen(false)}
                onScan={(barcode) => {
                    handleBarcodeScanned(barcode);
                    setScanDialogOpen(false);
                }}
            />
        </Box>
    );
};

export default StockTransferPage;
