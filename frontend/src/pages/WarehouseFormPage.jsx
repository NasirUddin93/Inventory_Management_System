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
} from '@mui/material';
import * as Yup from 'yup';
import PageHeader from '../components/PageHeader';
import { masterService } from '../services/masterService';

const warehouseSchema = Yup.object().shape({
    name_en: Yup.string().required('Warehouse name (English) is required').max(200),
    name_bn: Yup.string().max(200),
    location: Yup.string().max(300),
    manager_name: Yup.string().max(100),
    manager_phone: Yup.string().max(20),
    address: Yup.string().max(500),
});

export default function WarehouseFormPage() {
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
        resolver: yupResolver(warehouseSchema),
        defaultValues: {
            name_en: '',
            name_bn: '',
            location: '',
            manager_name: '',
            manager_phone: '',
            address: '',
        },
    });

    useEffect(() => {
        if (id) {
            loadWarehouse();
        }
    }, [id]);

    const loadWarehouse = async () => {
        try {
            setLoading(true);
            const data = await masterService.getWarehouse(id);
            reset({
                name_en: data.name_en || '',
                name_bn: data.name_bn || '',
                location: data.location || '',
                manager_name: data.manager_name || '',
                manager_phone: data.manager_phone || '',
                address: data.address || '',
            });
        } catch (error) {
            toast.error('Failed to load warehouse');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            if (id) {
                await masterService.updateWarehouse(id, data);
                toast.success('Warehouse updated successfully');
            } else {
                await masterService.createWarehouse(data);
                toast.success('Warehouse created successfully');
            }
            navigate('/warehouses');
        } catch (error) {
            toast.error(error.message || 'Failed to save warehouse');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit Warehouse' : 'New Warehouse'}
                subtitle={id ? 'Update warehouse details' : 'Create a new warehouse'}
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
                                <Grid item xs={12}>
                                    <Controller
                                        name="name_en"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Warehouse Name (English)"
                                                fullWidth
                                                error={!!errors.name_en}
                                                helperText={errors.name_en?.message}
                                                aria-label="Warehouse Name English"
                                                aria-required="true"
                                                aria-invalid={!!errors.name_en}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <Controller
                                        name="name_bn"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Warehouse Name (Bangla)"
                                                fullWidth
                                                error={!!errors.name_bn}
                                                helperText={errors.name_bn?.message}
                                                aria-label="Warehouse Name Bangla"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <Controller
                                        name="location"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Location/Area"
                                                fullWidth
                                                error={!!errors.location}
                                                helperText={errors.location?.message}
                                                aria-label="Location"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="manager_name"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Manager Name"
                                                fullWidth
                                                error={!!errors.manager_name}
                                                helperText={errors.manager_name?.message}
                                                aria-label="Manager Name"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="manager_phone"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Manager Phone"
                                                fullWidth
                                                error={!!errors.manager_phone}
                                                helperText={errors.manager_phone?.message}
                                                aria-label="Manager Phone"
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
                                                label="Full Address"
                                                fullWidth
                                                multiline
                                                rows={3}
                                                error={!!errors.address}
                                                helperText={errors.address?.message}
                                                aria-label="Address"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                                    <Button
                                        variant="outlined"
                                        onClick={() => navigate('/warehouses')}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        disabled={loading}
                                    >
                                        {loading ? <CircularProgress size={24} /> : (id ? 'Update' : 'Create')}
                                    </Button>
                                </Grid>
                            </Grid>
                        </form>
                    </CardContent>
                </Card>
            )}
        </Box>
    );
}
