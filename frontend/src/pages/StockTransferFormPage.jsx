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
import { inventoryService } from '../services/inventoryService';

const schema = Yup.object().shape({
    from_warehouse_id: Yup.number().required('From warehouse is required'),
    to_warehouse_id: Yup.number().required('To warehouse is required'),
    transfer_number: Yup.string().required('Transfer number is required'),
});

export default function StockTransferFormPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [warehouses, setWarehouses] = useState([]);

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            from_warehouse_id: '',
            to_warehouse_id: '',
            transfer_number: '',
        },
    });

    useEffect(() => {
        const loadWarehouses = async () => {
            try {
                const data = await masterService.getWarehouses();
                setWarehouses(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error(error);
            }
        };

        const loadTransfer = async () => {
            try {
                setLoading(true);
                const data = await inventoryService.getStockTransfer(id);
                reset({
                    from_warehouse_id: data.from_warehouse_id || '',
                    to_warehouse_id: data.to_warehouse_id || '',
                    transfer_number: data.transfer_number || '',
                });
            } catch (error) {
                toast.error('Failed to load stock transfer');
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadWarehouses();
        if (id) loadTransfer();
    }, [id, reset]);

    const onSubmit = async (formData) => {
        try {
            setLoading(true);
            if (id) {
                await inventoryService.updateStockTransfer(id, formData);
                toast.success('Stock transfer updated successfully');
            } else {
                await inventoryService.createStockTransfer(formData);
                toast.success('Stock transfer created successfully');
            }
            navigate('/stock-transfers');
        } catch (error) {
            toast.error(error.message || 'Failed to save stock transfer');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit Stock Transfer' : 'New Stock Transfer'}
                subtitle={id ? 'Update transfer details' : 'Create a new stock transfer'}
            />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="from_warehouse_id"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.from_warehouse_id}>
                                            <InputLabel>From Warehouse</InputLabel>
                                            <Select {...field} label="From Warehouse">
                                                <MenuItem value="">- Select -</MenuItem>
                                                {warehouses.map((w) => (
                                                    <MenuItem key={w.id} value={w.id}>{w.name_en || w.name}</MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="to_warehouse_id"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.to_warehouse_id}>
                                            <InputLabel>To Warehouse</InputLabel>
                                            <Select {...field} label="To Warehouse">
                                                <MenuItem value="">- Select -</MenuItem>
                                                {warehouses.map((w) => (
                                                    <MenuItem key={w.id} value={w.id}>{w.name_en || w.name}</MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="transfer_number"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField {...field} label="Transfer Number" fullWidth error={!!errors.transfer_number} helperText={errors.transfer_number?.message} />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                                <Button variant="outlined" onClick={() => navigate('/stock-transfers')}>Cancel</Button>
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
