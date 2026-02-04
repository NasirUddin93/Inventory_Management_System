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

const supplierSchema = Yup.object().shape({
    name_en: Yup.string().required('Supplier name (English) is required').max(200),
    name_bn: Yup.string().max(200),
    contact_person: Yup.string().max(100),
    email: Yup.string().email('Invalid email').max(100),
    phone: Yup.string().max(20),
    address: Yup.string().max(500),
});

export default function SupplierFormPage() {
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
        resolver: yupResolver(supplierSchema),
        defaultValues: {
            name_en: '',
            name_bn: '',
            contact_person: '',
            email: '',
            phone: '',
            address: '',
        },
    });

    useEffect(() => {
        if (id) {
            loadSupplier();
        }
    }, [id]);

    const loadSupplier = async () => {
        try {
            setLoading(true);
            const data = await masterService.getSupplier(id);
            reset({
                name_en: data.name_en || '',
                name_bn: data.name_bn || '',
                contact_person: data.contact_person || '',
                email: data.email || '',
                phone: data.phone || '',
                address: data.address || '',
            });
        } catch (error) {
            toast.error('Failed to load supplier');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            if (id) {
                await masterService.updateSupplier(id, data);
                toast.success('Supplier updated successfully');
            } else {
                await masterService.createSupplier(data);
                toast.success('Supplier created successfully');
            }
            navigate('/suppliers');
        } catch (error) {
            toast.error(error.message || 'Failed to save supplier');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit Supplier' : 'New Supplier'}
                subtitle={id ? 'Update supplier details' : 'Create a new supplier'}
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
                                                label="Supplier Name (English)"
                                                fullWidth
                                                error={!!errors.name_en}
                                                helperText={errors.name_en?.message}
                                                aria-label="Supplier Name English"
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
                                                label="Supplier Name (Bangla)"
                                                fullWidth
                                                error={!!errors.name_bn}
                                                helperText={errors.name_bn?.message}
                                                aria-label="Supplier Name Bangla"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="contact_person"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Contact Person"
                                                fullWidth
                                                error={!!errors.contact_person}
                                                helperText={errors.contact_person?.message}
                                                aria-label="Contact Person"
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
                                                aria-label="Email"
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
                                                aria-label="Phone"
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
                                        onClick={() => navigate('/suppliers')}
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
