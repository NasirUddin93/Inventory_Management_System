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
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Grid,
    CircularProgress,
} from '@mui/material';
import * as Yup from 'yup';
import PageHeader from '../components/PageHeader';
import { masterService } from '../services/masterService';

const itemSchema = Yup.object().shape({
    sku: Yup.string().required('SKU is required').max(50),
    name_en: Yup.string().required('Item name (English) is required').max(200),
    name_bn: Yup.string().max(200),
    category_id: Yup.number().required('Category is required'),
    unit_price: Yup.number().required('Unit price is required').min(0),
    description: Yup.string().max(500),
});

export default function ItemFormPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(itemSchema),
        defaultValues: {
            sku: '',
            name_en: '',
            name_bn: '',
            category_id: null,
            unit_price: '',
            description: '',
        },
    });

    // Load data
    useEffect(() => {
        loadCategories();
        if (id) {
            loadItem();
        }
    }, [id]);

    const loadCategories = async () => {
        try {
            const data = await masterService.getCategories();
            setCategories(Array.isArray(data) ? data : []);
        } catch (error) {
            console.warn('Failed to load categories', error);
            setCategories([]);
        }
    };

    const loadItem = async () => {
        try {
            setLoading(true);
            const data = await masterService.getItem(id);
            reset({
                sku: data.sku || '',
                name_en: data.name_en || '',
                name_bn: data.name_bn || '',
                category_id: data.category_id || null,
                unit_price: data.unit_price || '',
                description: data.description || '',
            });
        } catch (error) {
            toast.error('Failed to load item');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            if (id) {
                await masterService.updateItem(id, data);
                toast.success('Item updated successfully');
            } else {
                await masterService.createItem(data);
                toast.success('Item created successfully');
            }
            navigate('/items');
        } catch (error) {
            toast.error(error.message || 'Failed to save item');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit Item' : 'New Item'}
                subtitle={id ? 'Update item details' : 'Create a new item'}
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
                                        name="sku"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="SKU"
                                                fullWidth
                                                error={!!errors.sku}
                                                helperText={errors.sku?.message}
                                                aria-label="SKU"
                                                aria-required="true"
                                                aria-invalid={!!errors.sku}
                                                aria-describedby={errors.sku ? 'sku-error' : undefined}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="category_id"
                                        control={control}
                                        render={({ field }) => (
                                            <FormControl fullWidth error={!!errors.category_id}>
                                                <InputLabel>Category</InputLabel>
                                                <Select
                                                    {...field}
                                                    label="Category"
                                                    aria-label="Category"
                                                    aria-required="true"
                                                    aria-invalid={!!errors.category_id}
                                                >
                                                    <MenuItem value="">- Select Category -</MenuItem>
                                                    {categories.map((cat) => (
                                                        <MenuItem key={cat.id} value={cat.id}>
                                                            {cat.name_en || cat.name}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <Controller
                                        name="name_en"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Item Name (English)"
                                                fullWidth
                                                error={!!errors.name_en}
                                                helperText={errors.name_en?.message}
                                                aria-label="Item Name English"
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
                                                label="Item Name (Bangla)"
                                                fullWidth
                                                error={!!errors.name_bn}
                                                helperText={errors.name_bn?.message}
                                                aria-label="Item Name Bangla"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name="unit_price"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Unit Price (BDT)"
                                                type="number"
                                                inputProps={{ step: '0.01' }}
                                                fullWidth
                                                error={!!errors.unit_price}
                                                helperText={errors.unit_price?.message}
                                                aria-label="Unit Price"
                                                aria-required="true"
                                                aria-invalid={!!errors.unit_price}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <Controller
                                        name="description"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Description"
                                                fullWidth
                                                multiline
                                                rows={3}
                                                error={!!errors.description}
                                                helperText={errors.description?.message}
                                                aria-label="Description"
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                                    <Button
                                        variant="outlined"
                                        onClick={() => navigate('/items')}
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
