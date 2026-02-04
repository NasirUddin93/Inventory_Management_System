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
} from '@mui/material';
import * as Yup from 'yup';
import PageHeader from '../components/PageHeader';
import { masterService } from '../services/masterService';
import { salesService } from '../services/salesService';

const schema = Yup.object().shape({
    customer_id: Yup.number().required('Customer is required'),
    warehouse_id: Yup.number().required('Warehouse is required'),
    order_number: Yup.string().required('Order number is required'),
    currency: Yup.string().required('Currency is required'),
});

export default function SalesOrderFormPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [customers, setCustomers] = useState([]);
    const [warehouses, setWarehouses] = useState([]);

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            customer_id: '',
            warehouse_id: '',
            order_number: '',
            currency: 'BDT',
        },
    });

    useEffect(() => {
        const loadMeta = async () => {
            try {
                const [customersData, warehousesData] = await Promise.all([
                    masterService.getCustomers(),
                    masterService.getWarehouses(),
                ]);
                setCustomers(customersData || []);
                setWarehouses(warehousesData || []);
            } catch (error) {
                console.error(error);
            }
        };

        const loadSalesOrder = async () => {
            try {
                setLoading(true);
                const data = await salesService.getSalesOrder(id);
                reset({
                    customer_id: data.customer_id || '',
                    warehouse_id: data.warehouse_id || '',
                    order_number: data.order_number || '',
                    currency: data.currency || 'BDT',
                });
            } catch (error) {
                toast.error('Failed to load sales order');
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadMeta();
        if (id) loadSalesOrder();
    }, [id, reset]);

    const onSubmit = async (formData) => {
        try {
            setLoading(true);
            if (id) {
                await salesService.updateSalesOrder(id, formData);
                toast.success('Sales order updated successfully');
            } else {
                await salesService.createSalesOrder(formData);
                toast.success('Sales order created successfully');
            }
            navigate('/sales-orders');
        } catch (error) {
            toast.error(error.message || 'Failed to save sales order');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit Sales Order' : 'New Sales Order'}
                subtitle={id ? 'Update sales order details' : 'Create a new sales order'}
            />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="customer_id"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.customer_id}>
                                            <InputLabel>Customer</InputLabel>
                                            <Select {...field} label="Customer">
                                                <MenuItem value="">- Select Customer -</MenuItem>
                                                {customers.map((c) => (
                                                    <MenuItem key={c.id} value={c.id}>
                                                        {c.name_en || c.name || c.company_name || `Customer ${c.id}`}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="warehouse_id"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.warehouse_id}>
                                            <InputLabel>Warehouse</InputLabel>
                                            <Select {...field} label="Warehouse">
                                                <MenuItem value="">- Select Warehouse -</MenuItem>
                                                {warehouses.map((w) => (
                                                    <MenuItem key={w.id} value={w.id}>
                                                        {w.name_en || w.name || `Warehouse ${w.id}`}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="order_number"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label="Order Number"
                                            fullWidth
                                            error={!!errors.order_number}
                                            helperText={errors.order_number?.message}
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="currency"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.currency}>
                                            <InputLabel>Currency</InputLabel>
                                            <Select {...field} label="Currency">
                                                <MenuItem value="BDT">BDT</MenuItem>
                                                <MenuItem value="USD">USD</MenuItem>
                                                <MenuItem value="EUR">EUR</MenuItem>
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                                <Button variant="outlined" onClick={() => navigate('/sales-orders')}>Cancel</Button>
                                <Button type="submit" variant="contained" disabled={loading}>
                                    {loading ? <CircularProgress size={24} /> : (id ? 'Update' : 'Create')}
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                </CardContent>
            </Card>
        </Box>
    );
}
