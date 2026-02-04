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

const categorySchema = Yup.object().shape({
    name_en: Yup.string().required('Category name (English) is required').max(200),
    name_bn: Yup.string().max(200),
    description: Yup.string().max(500),
});

export default function CategoryFormPage() {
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
        resolver: yupResolver(categorySchema),
        defaultValues: {
            name_en: '',
            name_bn: '',
            description: '',
        },
    });

    useEffect(() => {
        if (id) {
            loadCategory();
        }
    }, [id]);

    const loadCategory = async () => {
        try {
            setLoading(true);
            const data = await masterService.getCategory(id);
            reset({
                name_en: data.name_en || '',
                name_bn: data.name_bn || '',
                description: data.description || '',
            });
        } catch (error) {
            toast.error('Failed to load category');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            if (id) {
                await masterService.updateCategory(id, data);
                toast.success('Category updated successfully');
            } else {
                await masterService.createCategory(data);
                toast.success('Category created successfully');
            }
            navigate('/categories');
        } catch (error) {
            toast.error(error.message || 'Failed to save category');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit Category' : 'New Category'}
                subtitle={id ? 'Update category details' : 'Create a new category'}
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
                                                label="Category Name (English)"
                                                fullWidth
                                                error={!!errors.name_en}
                                                helperText={errors.name_en?.message}
                                                aria-label="Category Name English"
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
                                                label="Category Name (Bangla)"
                                                fullWidth
                                                error={!!errors.name_bn}
                                                helperText={errors.name_bn?.message}
                                                aria-label="Category Name Bangla"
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
                                        onClick={() => navigate('/categories')}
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
