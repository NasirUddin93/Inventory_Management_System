import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import {
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    FormControl,
    Grid,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TableContainer,
    Paper,
} from '@mui/material';
import * as Yup from 'yup';
import PageHeader from '../components/PageHeader';
import { masterService } from '../services/masterService';
import { inventoryService } from '../services/inventoryService';
import useBarcodeScan from '../hooks/useBarcodeScan';
import { BarcodeScannerStatus, BarcodeScanDialog } from '../components/BarcodeScannerUI';

const schema = Yup.object().shape({
    warehouse_id: Yup.number().required('Warehouse is required'),
    adjustment_number: Yup.string().required('Adjustment number is required'),
    reason: Yup.string().required('Reason is required'),
    notes: Yup.string().nullable(),
});

export default function StockAdjustmentFormPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [warehouses, setWarehouses] = useState([]);
    const [scanDialogOpen, setScanDialogOpen] = useState(false);
    const [scannedItems, setScannedItems] = useState([]); // Items added via barcode
    const [allItems, setAllItems] = useState([]); // For barcode matching

    const {
        control,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            warehouse_id: '',
            adjustment_number: '',
            reason: 'inventory_count',
            notes: '',
        },
    });

    const watchWarehouseId = watch('warehouse_id');

    // Barcode scanner handler
    const handleBarcodeScanned = (barcode) => {
        // Find item by SKU
        const matchedItem = allItems.find(
            (item) => item.sku?.toLowerCase() === barcode.toLowerCase()
        );

        if (matchedItem) {
            // Check if already scanned
            const existing = scannedItems.find((si) => si.id === matchedItem.id);
            if (existing) {
                // Increment quantity
                setScannedItems(
                    scannedItems.map((si) =>
                        si.id === matchedItem.id
                            ? { ...si, quantity: (si.quantity || 0) + 1 }
                            : si
                    )
                );
            } else {
                // Add new scanned item
                setScannedItems([
                    ...scannedItems,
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
        const loadWarehouses = async () => {
            try {
                const data = await masterService.getWarehouses();
                setWarehouses(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error(error);
            }
        };

        const loadItems = async () => {
            try {
                const data = await masterService.getItems();
                setAllItems(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error(error);
            }
        };

        const loadAdjustment = async () => {
            try {
                setLoading(true);
                const data = await inventoryService.getStockAdjustment(id);
                reset({
                    warehouse_id: data.warehouse_id || '',
                    adjustment_number: data.adjustment_number || '',
                    reason: data.reason || 'inventory_count',
                    notes: data.notes || '',
                });
            } catch (error) {
                toast.error('Failed to load stock adjustment');
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadWarehouses();
        loadItems();
        if (id) loadAdjustment();
    }, [id, reset]);

    const onSubmit = async (formData) => {
        try {
            setLoading(true);
            if (id) {
                await inventoryService.updateStockAdjustment(id, formData);
                toast.success('Stock adjustment updated successfully');
            } else {
                await inventoryService.createStockAdjustment(formData);
                toast.success('Stock adjustment created successfully');
            }
            navigate('/stock-adjustments');
        } catch (error) {
            toast.error(error.message || 'Failed to save stock adjustment');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit Stock Adjustment' : 'New Stock Adjustment'}
                subtitle={id ? 'Update adjustment details' : 'Create a new stock adjustment'}
            />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="warehouse_id"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.warehouse_id}>
                                            <InputLabel>Warehouse</InputLabel>
                                            <Select {...field} label="Warehouse">
                                                <MenuItem value="">- Select -</MenuItem>
                                                {warehouses.map((w) => (
                                                    <MenuItem key={w.id} value={w.id}>{w.name_en || w.name}</MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="adjustment_number"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField {...field} label="Adjustment Number" fullWidth error={!!errors.adjustment_number} helperText={errors.adjustment_number?.message} />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="reason"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.reason}>
                                            <InputLabel>Reason</InputLabel>
                                            <Select {...field} label="Reason">
                                                <MenuItem value="damaged">Damaged</MenuItem>
                                                <MenuItem value="expired">Expired</MenuItem>
                                                <MenuItem value="lost">Lost</MenuItem>
                                                <MenuItem value="inventory_count">Inventory Count</MenuItem>
                                                <MenuItem value="other">Other</MenuItem>
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <Controller
                                    name="notes"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField {...field} label="Notes" fullWidth multiline rows={3} />
                                    )}
                                />
                            </Grid>

                            {scannedItems.length > 0 && (
                                <Grid item xs={12}>
                                    <TextField label="Scanned Items" fullWidth disabled value={scannedItems.length} helperText={`${scannedItems.length} item(s) added via barcode`} />
                                </Grid>
                            )}

                            <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                                <Button variant="outlined" onClick={() => navigate('/stock-adjustments')}>Cancel</Button>
                                <Button 
                                    variant="outlined" 
                                    onClick={() => setScanDialogOpen(true)}
                                >
                                    Manual Barcode Entry
                                </Button>
                                <Button type="submit" variant="contained" disabled={loading}>
                                    {loading ? <CircularProgress size={24} /> : (id ? 'Update' : 'Create')}
                                </Button>
                            </Grid>
                        </Grid>
                    </form>

                    {/* Scanned Items Display */}
                    {scannedItems.length > 0 && (
                        <Card sx={{ mt: 3 }}>
                            <CardContent>
                                <TableContainer component={Paper}>
                                    <Table>
                                        <TableHead>
                                            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                                <TableCell sx={{ fontWeight: 'bold' }}>SKU</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Item Name</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Quantity</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Action</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {scannedItems.map((item) => (
                                                <TableRow key={item.id}>
                                                    <TableCell>{item.sku}</TableCell>
                                                    <TableCell>{item.name}</TableCell>
                                                    <TableCell>{item.quantity}</TableCell>
                                                    <TableCell>
                                                        <Button 
                                                            size="small" 
                                                            color="error"
                                                            onClick={() => setScannedItems(scannedItems.filter((si) => si.id !== item.id))}
                                                        >
                                                            Remove
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    )}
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
}
