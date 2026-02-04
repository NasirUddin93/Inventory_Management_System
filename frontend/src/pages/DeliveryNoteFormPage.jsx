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
import { salesService } from '../services/salesService';

const schema = Yup.object().shape({
    so_id: Yup.number().required('Sales order is required'),
    dn_number: Yup.string().required('Delivery note number is required'),
    delivered_by: Yup.string().max(100),
});

export default function DeliveryNoteFormPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [salesOrders, setSalesOrders] = useState([]);

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            so_id: '',
            dn_number: '',
            delivered_by: '',
        },
    });

    useEffect(() => {
        const loadSalesOrders = async () => {
            try {
                const data = await salesService.getSalesOrders();
                const list = Array.isArray(data) ? data : data?.data?.data || data?.data || [];
                setSalesOrders(list);
            } catch (error) {
                console.error(error);
            }
        };

        const loadDeliveryNote = async () => {
            try {
                setLoading(true);
                const data = await salesService.getDeliveryNote(id);
                reset({
                    so_id: data.so_id || data.sales_order_id || '',
                    dn_number: data.dn_number || '',
                    delivered_by: data.delivered_by || '',
                });
            } catch (error) {
                toast.error('Failed to load delivery note');
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadSalesOrders();
        if (id) loadDeliveryNote();
    }, [id, reset]);

    const onSubmit = async (formData) => {
        try {
            setLoading(true);
            if (id) {
                await salesService.updateDeliveryNote(id, formData);
                toast.success('Delivery note updated successfully');
            } else {
                await salesService.createDeliveryNote(formData);
                toast.success('Delivery note created successfully');
            }
            navigate('/delivery-notes');
        } catch (error) {
            toast.error(error.message || 'Failed to save delivery note');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit Delivery Note' : 'New Delivery Note'}
                subtitle={id ? 'Update delivery note details' : 'Create a new delivery note'}
            />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="so_id"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.so_id}>
                                            <InputLabel>Sales Order</InputLabel>
                                            <Select {...field} label="Sales Order">
                                                <MenuItem value="">- Select Sales Order -</MenuItem>
                                                {salesOrders.map((so) => (
                                                    <MenuItem key={so.id} value={so.id}>
                                                        {so.order_number || `SO-${so.id}`}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="dn_number"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label="Delivery Note Number"
                                            fullWidth
                                            error={!!errors.dn_number}
                                            helperText={errors.dn_number?.message}
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="delivered_by"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField {...field} label="Delivered By" fullWidth />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                                <Button variant="outlined" onClick={() => navigate('/delivery-notes')}>Cancel</Button>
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
