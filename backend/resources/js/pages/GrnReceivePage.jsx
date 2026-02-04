import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import {
    Box,
    Card,
    CardContent,
    Button,
    TextField,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    IconButton,
    CircularProgress,
    Alert,
    Typography,
} from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import PageHeader from '../components/PageHeader';
import { grnSchema } from '../validations/purchaseValidation';
import { purchaseService } from '../services/purchaseService';

export default function GrnReceivePage() {
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const poId = searchParams.get('po_id');
    const [loading, setLoading] = useState(false);
    const [purchaseOrder, setPurchaseOrder] = useState(null);
    const [loadingPO, setLoadingPO] = useState(false);

    const {
        control,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(grnSchema),
        defaultValues: {
            purchase_order_id: poId ? parseInt(poId) : '',
            received_date: new Date().toISOString().split('T')[0],
            items: [],
            notes: '',
        },
    });

    const { fields, remove } = useFieldArray({
        control,
        name: 'items',
    });

    const watchItems = watch('items');

    // Load PO if provided
    useEffect(() => {
        if (poId) {
            loadPurchaseOrder();
        }
    }, [poId]);

    const loadPurchaseOrder = async () => {
        try {
            setLoadingPO(true);
            const po = await purchaseService.getPurchaseOrder(poId);
            setPurchaseOrder(po);

            // Initialize items from PO
            const items = po.items?.map((item) => ({
                po_item_id: item.id,
                item_id: item.item_id,
                item_name: item.item_name,
                ordered_quantity: item.quantity,
                received_quantity: item.quantity,
                batch_number: '',
                expiry_date: '',
            })) || [];

            reset({
                purchase_order_id: po.id,
                received_date: new Date().toISOString().split('T')[0],
                items,
                notes: '',
            });
        } catch (error) {
            toast.error('Failed to load purchase order');
            console.error(error);
        } finally {
            setLoadingPO(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            await purchaseService.createGrn(data);
            toast.success('Goods Receive Note created successfully');
            navigate('/goods-receive');
        } catch (error) {
            toast.error(error.message || 'Failed to create GRN');
        } finally {
            setLoading(false);
        }
    };

    if (loadingPO) {
        return (
            <Box display="flex" justifyContent="center" p={4}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <PageHeader
                title="Goods Receive Note"
                breadcrumbs={[
                    { label: 'Goods Receive', to: '/goods-receive' },
                    { label: 'New GRN' },
                ]}
            />

            <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={3}>
                    {/* PO Info */}
                    {purchaseOrder && (
                        <Grid item xs={12}>
                            <Alert severity="info">
                                <Typography variant="body2">
                                    <strong>Purchase Order:</strong> {purchaseOrder.po_number} | 
                                    <strong> Supplier:</strong> {purchaseOrder.supplier_name} | 
                                    <strong> Total Amount:</strong> ৳{purchaseOrder.total_amount?.toLocaleString('bn-BD')}
                                </Typography>
                            </Alert>
                        </Grid>
                    )}

                    {/* Header */}
                    <Grid item xs={12}>
                        <Card>
                            <CardContent>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <Controller
                                            name="received_date"
                                            control={control}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Received Date"
                                                    type="date"
                                                    fullWidth
                                                    InputLabelProps={{ shrink: true }}
                                                    error={!!errors.received_date}
                                                    helperText={errors.received_date?.message}
                                                />
                                            )}
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <Controller
                                            name="notes"
                                            control={control}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Notes (Condition, Damage, etc.)"
                                                    multiline
                                                    rows={2}
                                                    fullWidth
                                                    error={!!errors.notes}
                                                    helperText={errors.notes?.message}
                                                />
                                            )}
                                        />
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Line Items */}
                    <Grid item xs={12}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Received Items
                                </Typography>

                                {errors.items?.message && (
                                    <Alert severity="error" sx={{ mb: 2 }}>
                                        {errors.items.message}
                                    </Alert>
                                )}

                                <Table>
                                    <TableHead>
                                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                            <TableCell>Item</TableCell>
                                            <TableCell align="right">Ordered Qty</TableCell>
                                            <TableCell align="right">Received Qty</TableCell>
                                            <TableCell>Batch #</TableCell>
                                            <TableCell>Expiry Date</TableCell>
                                            <TableCell align="center">Action</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {fields.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                                                    No items to receive
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            fields.map((field, index) => (
                                                <TableRow key={field.id}>
                                                    <TableCell>
                                                        {watchItems[index]?.item_name}
                                                    </TableCell>
                                                    <TableCell align="right">
                                                        {watchItems[index]?.ordered_quantity}
                                                    </TableCell>
                                                    <TableCell align="right">
                                                        <Controller
                                                            name={`items.${index}.received_quantity`}
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    type="number"
                                                                    size="small"
                                                                    inputProps={{ step: '0.01' }}
                                                                    sx={{ width: 80 }}
                                                                    error={!!errors.items?.[index]?.received_quantity}
                                                                />
                                                            )}
                                                        />
                                                    </TableCell>
                                                    <TableCell>
                                                        <Controller
                                                            name={`items.${index}.batch_number`}
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    size="small"
                                                                    placeholder="Optional"
                                                                    sx={{ width: 100 }}
                                                                />
                                                            )}
                                                        />
                                                    </TableCell>
                                                    <TableCell>
                                                        <Controller
                                                            name={`items.${index}.expiry_date`}
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    type="date"
                                                                    size="small"
                                                                    InputLabelProps={{ shrink: true }}
                                                                    sx={{ width: 120 }}
                                                                />
                                                            )}
                                                        />
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => remove(index)}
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
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Stock Impact Preview */}
                    {fields.length > 0 && (
                        <Grid item xs={12}>
                            <Card sx={{ backgroundColor: '#f9f9f9' }}>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Stock Impact Preview
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Once received, {fields.length} item(s) will be added to warehouse stock
                                    </Typography>
                                    <Table size="small">
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Item</TableCell>
                                                <TableCell align="right">Qty to Add</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {fields.map((field, index) => (
                                                <TableRow key={field.id}>
                                                    <TableCell>{watchItems[index]?.item_name}</TableCell>
                                                    <TableCell align="right">
                                                        +{watchItems[index]?.received_quantity}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        </Grid>
                    )}

                    {/* Action Buttons */}
                    <Grid item xs={12}>
                        <Box display="flex" gap={2} justifyContent="flex-end">
                            <Button
                                variant="outlined"
                                onClick={() => navigate('/goods-receive')}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="contained"
                                type="submit"
                                disabled={loading || fields.length === 0}
                            >
                                {loading ? <CircularProgress size={24} /> : 'Receive Goods'}
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </form>
        </Box>
    );
}
