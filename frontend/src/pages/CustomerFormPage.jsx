import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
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
    CircularProgress,
    FormControlLabel,
    Switch,
} from '@mui/material';
import * as Yup from 'yup';
import PageHeader from '../components/PageHeader';
import { masterService } from '../services/masterService';

const customerSchema = Yup.object().shape({
    code: Yup.string().max(50),
    name: Yup.string().required('Customer name is required').max(200),
    phone: Yup.string().max(50),
    email: Yup.string().email('Invalid email').max(100),
    address: Yup.string().max(500),
    city: Yup.string().max(100),
    country: Yup.string().max(100),
    credit_limit: Yup.number().min(0).nullable(),
    payment_terms: Yup.string().max(100),
    is_active: Yup.boolean(),
});

export default function CustomerFormPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(customerSchema),
        defaultValues: {
            code: '',
            name: '',
            phone: '',
            email: '',
            address: '',
            city: '',
            country: '',
            credit_limit: '',
            payment_terms: '',
            is_active: true,
        },
    });

    useEffect(() => {
        if (id) {
            loadCustomer();
        }
    }, [id]);

    const loadCustomer = async () => {
        try {
            setLoading(true);
            const data = await masterService.getCustomer(id);
            reset({
                code: data.code || '',
                name: data.name || '',
                phone: data.phone || '',
                email: data.email || '',
                address: data.address || '',
                city: data.city || '',
                country: data.country || '',
                credit_limit: data.credit_limit || '',
                payment_terms: data.payment_terms || '',
                is_active: data.is_active !== undefined ? data.is_active : true,
            });
        } catch (error) {
            toast.error('Failed to load customer');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            if (id) {
                await masterService.updateCustomer(id, data);
                toast.success('Customer updated successfully');
            } else {
                await masterService.createCustomer(data);
                toast.success('Customer created successfully');
            }
            navigate('/customers');
        } catch (error) {
            toast.error(error.message || 'Failed to save customer');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit Customer' : 'New Customer'}
                subtitle={id ? 'Update customer details' : 'Create a new customer'}
            />

            {loading && id ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                    <CircularProgress />
                </Box>
            ) : (
                <Card sx={{ mt: 3 }}>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="code"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Customer Code"
                                                fullWidth
                                                error={!!errors.code}
                                                helperText={errors.code?.message}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="name"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Customer Name"
                                                fullWidth
                                                required
                                                error={!!errors.name}
                                                helperText={errors.name?.message}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="phone"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Phone"
                                                fullWidth
                                                error={!!errors.phone}
                                                helperText={errors.phone?.message}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="email"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Email"
                                                type="email"
                                                fullWidth
                                                error={!!errors.email}
                                                helperText={errors.email?.message}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <Controller
                                        name="address"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Address"
                                                fullWidth
                                                multiline
                                                rows={2}
                                                error={!!errors.address}
                                                helperText={errors.address?.message}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="city"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="City"
                                                fullWidth
                                                error={!!errors.city}
                                                helperText={errors.city?.message}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="country"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Country"
                                                fullWidth
                                                error={!!errors.country}
                                                helperText={errors.country?.message}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="credit_limit"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Credit Limit (BDT)"
                                                type="number"
                                                inputProps={{ step: '0.01', min: '0' }}
                                                fullWidth
                                                error={!!errors.credit_limit}
                                                helperText={errors.credit_limit?.message}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="payment_terms"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Payment Terms"
                                                fullWidth
                                                error={!!errors.payment_terms}
                                                helperText={errors.payment_terms?.message}
                                                placeholder="e.g., Net 30, COD"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <Controller
                                        name="is_active"
                                        control={control}
                                        render={({ field }) => (
                                            <FormControlLabel
                                                control={
                                                    <Switch
                                                        checked={field.value}
                                                        onChange={field.onChange}
                                                    />
                                                }
                                                label="Active"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                                        <Button
                                            variant="outlined"
                                            onClick={() => navigate('/customers')}
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            type="submit"
                                            variant="contained"
                                            disabled={loading}
                                        >
                                            {loading ? <CircularProgress size={24} /> : id ? 'Update' : 'Create'}
                                        </Button>
                                    </Box>
                                </Grid>
                            </Grid>
                        </form>
                    </CardContent>
                </Card>
            )}
        </Box>
    );
}
