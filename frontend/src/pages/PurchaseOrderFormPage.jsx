import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    IconButton,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from '@mui/material';
import { Delete as DeleteIcon, Add as AddIcon } from '@mui/icons-material';
import PageHeader from '../components/PageHeader';
import { purchaseOrderSchema } from '../validations/purchaseValidation';
import { purchaseService } from '../services/purchaseService';
import { masterService } from '../services/masterService';

export default function PurchaseOrderFormPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [suppliers, setSuppliers] = useState([]);
    const [warehouses, setWarehouses] = useState([]);
    const [items, setItems] = useState([]);
    const [itemPrices, setItemPrices] = useState({});
    const [showItemDialog, setShowItemDialog] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    const {
        control,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
        setValue,
    } = useForm({
        resolver: yupResolver(purchaseOrderSchema),
        defaultValues: {
            supplier_id: '',
            warehouse_id: '',
            po_date: new Date().toISOString().split('T')[0],
            expected_delivery_date: '',
            items: [],
            notes: '',
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'items',
    });

    const watchItems = watch('items');

    // Load initial data
    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                
                // Load suppliers from API
                try {
                    const suppliersData = await masterService.getSuppliers();
                    if (Array.isArray(suppliersData) && suppliersData.length > 0) {
                        setSuppliers(suppliersData.map(s => ({ 
                            id: s.id, 
                            name: s.name_en || s.name || s.name_bn || 'Unknown'
                        })));
                    } else {
                        throw new Error('No suppliers');
                    }
                } catch (err) {
                    console.warn('Failed to load suppliers, using mock data', err);
                    setSuppliers([
                        { id: 1, name: 'Tech Supplies Ltd' },
                        { id: 2, name: 'Office Solutions' },
                    ]);
                }
                
                // Load warehouses from API
                try {
                    const warehousesData = await masterService.getWarehouses();
                    if (Array.isArray(warehousesData) && warehousesData.length > 0) {
                        setWarehouses(warehousesData.map(w => ({ 
                            id: w.id, 
                            name: w.name_en || w.name || w.name_bn || 'Unknown'
                        })));
                    } else {
                        throw new Error('No warehouses');
                    }
                } catch (err) {
                    console.warn('Failed to load warehouses, using mock data', err);
                    setWarehouses([
                        { id: 1, name: 'Main Warehouse' },
                        { id: 2, name: 'Chittagong Branch' },
                    ]);
                }
                
                // Load items from API
                try {
                    const itemsData = await masterService.getItems();
                    if (Array.isArray(itemsData) && itemsData.length > 0) {
                        setItems(itemsData.map(i => ({ 
                            id: i.id, 
                            name: i.name_en || i.name || 'Unknown',
                            sku: i.sku || ''
                        })));
                    } else {
                        throw new Error('No items');
                    }
                } catch (err) {
                    console.warn('Failed to load items, using mock data', err);
                    setItems([
                        { id: 1, name: 'Laptop Computer', sku: 'ITEM-001' },
                        { id: 2, name: 'USB Cable', sku: 'ITEM-002' },
                        { id: 3, name: 'A4 Paper', sku: 'ITEM-003' },
                        { id: 4, name: 'Ball Pen', sku: 'ITEM-004' },
                    ]);
                }

                // If editing, load PO data
                if (id) {
                    try {
                        const poData = await purchaseService.getPurchaseOrder(id);
                        
                        // Transform API data to match form structure
                        const transformedData = {
                            supplier_id: poData.supplier_id,
                            warehouse_id: poData.warehouse_id,
                            po_date: poData.po_date,
                            expected_delivery_date: poData.expected_delivery_date || '',
                            notes: poData.notes || '',
                            items: (poData.items || []).map(item => ({
                                item_id: item.item_id,
                                quantity: item.quantity_ordered,
                                unit_price: item.unit_price,
                            })) || [{ item_id: '', quantity: '', unit_price: '' }],
                        };
                        
                        reset(transformedData);
                    } catch (error) {
                        toast.error('Failed to load purchase order');
                        console.error(error);
                    }
                }
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [id, reset]);

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            // Transform items array to match API expectations
            const transformedData = {
                ...data,
                items: data.items.map(item => ({
                    item_id: item.item_id,
                    quantity_ordered: item.quantity,
                    unit_price: item.unit_price,
                }))
            };
            
            if (id) {
                await purchaseService.updatePurchaseOrder(id, transformedData);
                toast.success('Purchase order updated successfully');
            } else {
                const response = await purchaseService.createPurchaseOrder(transformedData);
                toast.success('Purchase order created successfully');
                navigate(`/purchase-orders/${response.id}/edit`);
            }
        } catch (error) {
            toast.error(error.message || 'Failed to save purchase order');
        } finally {
            setLoading(false);
        }
    };

    const handleAddItem = (item) => {
        append({
            item_id: item.id,
            quantity: '',
            unit_price: itemPrices[item.id] || '',
        });
        setShowItemDialog(false);
    };

    const calculateLineTotal = (quantity, unitPrice) => {
        const qty = parseFloat(quantity) || 0;
        const price = parseFloat(unitPrice) || 0;
        return (qty * price).toLocaleString('bn-BD', {
            style: 'currency',
            currency: 'BDT',
            maximumFractionDigits: 0,
        });
    };

    const calculateTotal = () => {
        return watchItems.reduce((sum, item) => {
            const qty = parseFloat(item.quantity) || 0;
            const price = parseFloat(item.unit_price) || 0;
            return sum + qty * price;
        }, 0);
    };

    const getItemName = (itemId) => {
        return items.find((i) => i.id === itemId)?.name || 'Unknown Item';
    };

    if (loading && id) {
        return (
            <Box display="flex" justifyContent="center" p={4}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit Purchase Order' : 'Create Purchase Order'}
                breadcrumbs={[
                    { label: 'Purchase Orders', to: '/purchase-orders' },
                    { label: id ? 'Edit' : 'Create' },
                ]}
            />

            <form onSubmit={handleSubmit(onSubmit)} aria-label="Purchase order form">
                <Grid container spacing={3}>
                    {/* Header Section */}
                    <Grid item xs={12}>
                        <Card>
                            <CardContent>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <Controller
                                            name="supplier_id"
                                            control={control}
                                            render={({ field }) => (
                                                <FormControl fullWidth error={!!errors.supplier_id}>
                                                    <InputLabel id="supplier-label">Supplier</InputLabel>
                                                    <Select
                                                        {...field}
                                                        labelId="supplier-label"
                                                        label="Supplier"
                                                        aria-label="Select supplier"
                                                        aria-required="true"
                                                        aria-invalid={!!errors.supplier_id}
                                                        aria-describedby={errors.supplier_id ? "supplier-error" : undefined}
                                                    >
                                                        {suppliers.map((supplier) => (
                                                            <MenuItem key={supplier.id} value={supplier.id}>
                                                                {supplier.name}
                                                            </MenuItem>
                                                        ))}
                                                    </Select>
                                                </FormControl>
                                            )}
                                        />
                                        {errors.supplier_id && (
                                            <Box color="error.main" fontSize="0.75rem" mt={0.5} id="supplier-error" role="alert">
                                                {errors.supplier_id.message}
                                            </Box>
                                        )}
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <Controller
                                            name="warehouse_id"
                                            control={control}
                                            render={({ field }) => (
                                                <FormControl fullWidth error={!!errors.warehouse_id}>
                                                    <InputLabel id="warehouse-label">Warehouse</InputLabel>
                                                    <Select
                                                        {...field}
                                                        labelId="warehouse-label"
                                                        label="Warehouse"
                                                        aria-label="Select warehouse"
                                                        aria-required="true"
                                                        aria-invalid={!!errors.warehouse_id}
                                                        aria-describedby={errors.warehouse_id ? "warehouse-error" : undefined}
                                                    >
                                                        {warehouses.map((warehouse) => (
                                                            <MenuItem key={warehouse.id} value={warehouse.id}>
                                                                {warehouse.name}
                                                            </MenuItem>
                                                        ))}
                                                    </Select>
                                                </FormControl>
                                            )}
                                        />
                                        {errors.warehouse_id && (
                                            <Box color="error.main" fontSize="0.75rem" mt={0.5} id="warehouse-error" role="alert">
                                                {errors.warehouse_id.message}
                                            </Box>
                                        )}
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <Controller
                                            name="po_date"
                                            control={control}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Order Date"
                                                    type="date"
                                                    fullWidth
                                                    InputLabelProps={{ shrink: true }}
                                                    error={!!errors.po_date}
                                                    helperText={errors.po_date?.message}
                                                    inputProps={{
                                                        'aria-label': 'Order date',
                                                        'aria-required': true,
                                                        'aria-invalid': !!errors.po_date,
                                                    }}
                                                />
                                            )}
                                        />
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <Controller
                                            name="expected_delivery_date"
                                            control={control}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Expected Delivery Date"
                                                    type="date"
                                                    fullWidth
                                                    InputLabelProps={{ shrink: true }}
                                                    error={!!errors.expected_delivery_date}
                                                    helperText={errors.expected_delivery_date?.message}
                                                    inputProps={{
                                                        'aria-label': 'Expected delivery date',
                                                        'aria-required': true,
                                                        'aria-invalid': !!errors.expected_delivery_date,
                                                    }}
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
                                                    label="Notes"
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

                    {/* Line Items Section */}
                    <Grid item xs={12}>
                        <Card>
                            <CardContent>
                                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                                    <Box>Line Items</Box>
                                    <Button
                                        variant="contained"
                                        startIcon={<AddIcon />}
                                        onClick={() => setShowItemDialog(true)}
                                    >
                                        Add Item
                                    </Button>
                                </Box>

                                {errors.items?.message && (
                                    <Box color="error.main" fontSize="0.875rem" mb={2}>
                                        {errors.items.message}
                                    </Box>
                                )}

                                <Table>
                                    <TableHead>
                                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                            <TableCell>Item</TableCell>
                                            <TableCell align="right">Quantity</TableCell>
                                            <TableCell align="right">Unit Price</TableCell>
                                            <TableCell align="right">Line Total</TableCell>
                                            <TableCell align="center">Action</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {fields.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                                                    No items added yet
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            fields.map((field, index) => (
                                                <TableRow key={field.id}>
                                                    <TableCell>
                                                        {getItemName(watchItems[index]?.item_id)}
                                                    </TableCell>
                                                    <TableCell align="right">
                                                        <Controller
                                                            name={`items.${index}.quantity`}
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    type="number"
                                                                    size="small"
                                                                    inputProps={{ step: '0.01' }}
                                                                    sx={{ width: 100 }}
                                                                />
                                                            )}
                                                        />
                                                    </TableCell>
                                                    <TableCell align="right">
                                                        <Controller
                                                            name={`items.${index}.unit_price`}
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    type="number"
                                                                    size="small"
                                                                    inputProps={{ step: '0.01' }}
                                                                    sx={{ width: 100 }}
                                                                />
                                                            )}
                                                        />
                                                    </TableCell>
                                                    <TableCell align="right">
                                                        {calculateLineTotal(
                                                            watchItems[index]?.quantity,
                                                            watchItems[index]?.unit_price
                                                        )}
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
                                        <TableRow sx={{ backgroundColor: '#f9f9f9' }}>
                                            <TableCell colSpan={3} align="right" sx={{ fontWeight: 'bold' }}>
                                                Total:
                                            </TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                                                {calculateTotal().toLocaleString('bn-BD', {
                                                    style: 'currency',
                                                    currency: 'BDT',
                                                    maximumFractionDigits: 0,
                                                })}
                                            </TableCell>
                                            <TableCell />
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Action Buttons */}
                    <Grid item xs={12}>
                        <Box display="flex" gap={2} justifyContent="flex-end">
                            <Button
                                variant="outlined"
                                onClick={() => navigate('/purchase-orders')}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="contained"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? <CircularProgress size={24} /> : 'Save'}
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </form>

            {/* Add Item Dialog */}
            <Dialog
                open={showItemDialog}
                onClose={() => setShowItemDialog(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>Select Item</DialogTitle>
                <DialogContent>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Item</TableCell>
                                <TableCell>SKU</TableCell>
                                <TableCell align="center">Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {items.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.name}</TableCell>
                                    <TableCell>{item.sku}</TableCell>
                                    <TableCell align="center">
                                        <Button
                                            size="small"
                                            variant="contained"
                                            onClick={() => handleAddItem(item)}
                                        >
                                            Add
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setShowItemDialog(false)}>Close</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
