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

const schema = Yup.object().shape({
    name: Yup.string().required('Name is required').max(100),
    email: Yup.string().email('Invalid email').required('Email is required'),
    role: Yup.string().required('Role is required'),
    status: Yup.string().required('Status is required'),
});

export default function UserFormPage() {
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
        resolver: yupResolver(schema),
        defaultValues: {
            name: '',
            email: '',
            role: 'staff',
            status: 'active',
        },
    });

    useEffect(() => {
        const loadUser = async () => {
            try {
                setLoading(true);
                const data = await masterService.getUser(id);
                reset({
                    name: data.name || '',
                    email: data.email || '',
                    role: data.role || 'staff',
                    status: data.status || 'active',
                });
            } catch (error) {
                toast.error('Failed to load user');
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        if (id) loadUser();
    }, [id, reset]);

    const onSubmit = async (formData) => {
        try {
            setLoading(true);
            if (id) {
                await masterService.updateUser(id, formData);
                toast.success('User updated successfully');
            } else {
                await masterService.createUser(formData);
                toast.success('User created successfully');
            }
            navigate('/users');
        } catch (error) {
            toast.error(error.message || 'Failed to save user');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <PageHeader
                title={id ? 'Edit User' : 'New User'}
                subtitle={id ? 'Update user details' : 'Create a new user'}
            />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="name"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField {...field} label="Name" fullWidth error={!!errors.name} helperText={errors.name?.message} />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="email"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField {...field} label="Email" type="email" fullWidth error={!!errors.email} helperText={errors.email?.message} />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="role"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.role}>
                                            <InputLabel>Role</InputLabel>
                                            <Select {...field} label="Role">
                                                <MenuItem value="admin">Admin</MenuItem>
                                                <MenuItem value="manager">Manager</MenuItem>
                                                <MenuItem value="staff">Staff</MenuItem>
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Controller
                                    name="status"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth error={!!errors.status}>
                                            <InputLabel>Status</InputLabel>
                                            <Select {...field} label="Status">
                                                <MenuItem value="active">Active</MenuItem>
                                                <MenuItem value="inactive">Inactive</MenuItem>
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                                <Button variant="outlined" onClick={() => navigate('/users')}>Cancel</Button>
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
