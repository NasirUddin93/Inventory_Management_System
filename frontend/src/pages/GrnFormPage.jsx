import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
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
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from '@mui/material';
import * as Yup from 'yup';
import PageHeader from '../components/PageHeader';
import { purchaseService } from '../services/purchaseService';
import useBarcodeScan from '../hooks/useBarcodeScan';
import { BarcodeScannerStatus, BarcodeScanDialog } from '../components/BarcodeScannerUI';

const schema = Yup.object().shape({
    purchase_order_id: Yup.number().required('Purchase order is required'),
    received_date: Yup.string().nullable(),
    items: Yup.array().of(
        Yup.object().shape({
            po_item_id: Yup.number().required(),
            received_quantity: Yup.number().required().min(0.001),
            batch_number: Yup.string().nullable(),
            expiry_date: Yup.string().nullable(),
        })
    ),
});

export default function GrnFormPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [poList, setPoList] = useState([]);
    const [selectedPo, setSelectedPo] = useState(null);
    const [scanDialogOpen, setScanDialogOpen] = useState(false);
    const [allItems, setAllItems] = useState([]); // All available items for barcode matching

    const {
        control,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            purchase_order_id: '',
            received_date: new Date().toISOString().split('T')[0],
            items: [],
        },
    });

    const { fields, replace } = useFieldArray({
        control,
        name: 'items',
    });

    const watchPoId = watch('purchase_order_id');

    // Barcode scanner handler
    const handleBarcodeScanned = (barcode) => {
        // Try to find matching item in PO by SKU
        const matchedPoItem = selectedPo?.items?.find(
            (item) => item.item?.sku?.toLowerCase() === barcode.toLowerCase()
        );

        if (matchedPoItem) {
            // Check if already in form
            const index = fields.findIndex((f) => f.po_item_id === matchedPoItem.id);
            if (index >= 0) {
                // Increment quantity
                const current = watch(`items.${index}.received_quantity`);
                setValue(`items.${index}.received_quantity`, (parseFloat(current) || 0) + 1);
            } else {
                // Add new item
                const newItem = {
                    po_item_id: matchedPoItem.id,
                    received_quantity: 1,
                    batch_number: '',
                    expiry_date: '',
                };
                replace([...fields.map((f) => ({ ...f })), newItem]);
            }
            toast.success(`Added: ${matchedPoItem.item?.name_en || matchedPoItem.item?.name}`);
        } else {
            toast.warning(`Item not found with SKU: ${barcode}`);
        }
    };

    // Initialize barcode scanner
    const { scannedBarcode, isScanning } = useBarcodeScan(handleBarcodeScanned);

    useEffect(() => {
        const loadPoList = async () => {
            try {
                const data = await purchaseService.getPurchaseOrders();
                const list = Array.isArray(data) ? data : data?.data || [];
                setPoList(list);
            } catch (error) {
                console.error(error);
                setPoList([]);
            }
        };

        const loadGrn = async () => {
            try {
                setLoading(true);
                const data = await purchaseService.getGrn(id);
                reset({
                    purchase_order_id: data.purchase_order_id || '',
                    received_date: data.received_date || '',
                    items: (data.items || []).map((item) => ({
                        po_item_id: item.po_item_id,
                        received_quantity: item.received_quantity,
                        batch_number: item.batch_number || '',
                        expiry_date: item.expiry_date || '',
                    })),
                });
                setSelectedPo(data.purchase_order || null);
            } catch (error) {
                toast.error('Failed to load GRN');
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadPoList();
        if (id) loadGrn();
    }, [id, reset]);

    useEffect(() => {
        const loadPoItems = async () => {
            if (!watchPoId || id) return;
            try {
                const po = await purchaseService.getPurchaseOrder(watchPoId);
                setSelectedPo(po);
                const items = (po.items || []).map((item) => ({
                    po_item_id: item.id,
                    received_quantity: item.quantity_ordered || 0,
                    batch_number: '',
                    expiry_date: '',
                }));
                replace(items);
            } catch (error) {
                console.error(error);
            }
        };

        loadPoItems();
    }, [watchPoId, id, replace]);

    const onSubmit = async (formData) => {
        try {
            setLoading(true);
            if (id) {
                // For existing GRN, add/receive items one by one
                for (const item of formData.items) {
                    await purchaseService.receiveGrnItem(id, {
                        po_item_id: item.po_item_id,
                        received_quantity: item.received_quantity,
                        batch_number: item.batch_number,
                        expiry_date: item.expiry_date,
                    });
                }
                toast.success('GRN items received successfully');
            } else {
                await purchaseService.createGrn(formData);
                toast.success('GRN created successfully');
            }
            navigate('/goods-receive');
        } catch (error) {
            toast.error(error.message || 'Failed to save GRN');
        } finally {
            setLoading(false);
        }
    };

    const poItemMap = useMemo(() => {
        const map = {};
        (selectedPo?.items || []).forEach((item) => {
            map[item.id] = item;
        });
        return map;
    }, [selectedPo]);

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit GRN' : 'New GRN'}
                subtitle={id ? 'Receive items into stock' : 'Create a new goods receive note'}
            />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="purchase_order_id"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.purchase_order_id}>
                                            <InputLabel>Purchase Order</InputLabel>
                                            <Select {...field} label="Purchase Order" disabled={!!id}>
                                                <MenuItem value="">- Select PO -</MenuItem>
                                                {poList.map((po) => (
                                                    <MenuItem key={po.id} value={po.id}>
                                                        {po.po_number || `PO-${po.id}`}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="received_date"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField {...field} label="Received Date" type="date" fullWidth InputLabelProps={{ shrink: true }} />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <Typography variant="subtitle1" sx={{ mb: 1 }}>Items</Typography>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Item</TableCell>
                                            <TableCell>Received Qty</TableCell>
                                            <TableCell>Batch</TableCell>
                                            <TableCell>Expiry Date</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {fields.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={4} align="center" sx={{ color: 'text.secondary' }}>
                                                    Select a purchase order to load items.
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            fields.map((field, index) => {
                                                const item = poItemMap[field.po_item_id];
                                                return (
                                                    <TableRow key={field.id}>
                                                        <TableCell>{item?.item?.name_en || item?.item?.name || `Item ${field.po_item_id}`}</TableCell>
                                                        <TableCell>
                                                            <Controller
                                                                name={`items.${index}.received_quantity`}
                                                                control={control}
                                                                render={({ field: qtyField }) => (
                                                                    <TextField {...qtyField} type="number" inputProps={{ step: '0.001' }} size="small" />
                                                                )}
                                                            />
                                                        </TableCell>
                                                        <TableCell>
                                                            <Controller
                                                                name={`items.${index}.batch_number`}
                                                                control={control}
                                                                render={({ field: batchField }) => (
                                                                    <TextField {...batchField} size="small" />
                                                                )}
                                                            />
                                                        </TableCell>
                                                        <TableCell>
                                                            <Controller
                                                                name={`items.${index}.expiry_date`}
                                                                control={control}
                                                                render={({ field: expField }) => (
                                                                    <TextField {...expField} type="date" size="small" InputLabelProps={{ shrink: true }} />
                                                                )}
                                                            />
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })
                                        )}
                                    </TableBody>
                                </Table>
                            </Grid>

                            <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                                <Button variant="outlined" onClick={() => navigate('/goods-receive')}>Cancel</Button>
                                <Button 
                                    variant="outlined" 
                                    onClick={() => setScanDialogOpen(true)}
                                    sx={{ ml: 'auto' }}
                                >
                                    Manual Barcode Entry
                                </Button>
                                <Button type="submit" variant="contained" disabled={loading}>
                                    {loading ? <CircularProgress size={24} /> : (id ? 'Receive Items' : 'Create GRN')}
                                </Button>
                            </Grid>
                        </Grid>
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
}
