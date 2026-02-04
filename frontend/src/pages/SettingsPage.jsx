import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Grid, Divider, CircularProgress, Alert } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'react-toastify';
import PageHeader from '../components/PageHeader';
import { settingsService } from '../services/settingsService';

const SettingsPage = () => {
    const [loading, setLoading] = useState(false);
    const [settings, setSettings] = useState(null);
    
    const { control: companyControl, handleSubmit: handleCompanySubmit, reset: resetCompany } = useForm({
        defaultValues: {
            name: '',
            name_bn: '',
            email: '',
            phone: '',
            address: '',
            bin: '',
            tin: '',
            trade_license: '',
            currency: 'BDT',
            timezone: 'Asia/Dhaka',
            fiscal_year_start: '',
        }
    });

    const { control: systemControl, handleSubmit: handleSystemSubmit, reset: resetSystem } = useForm({
        defaultValues: {
            date_format: 'Y-m-d',
            time_format: 'H:i:s',
            language: 'en',
        }
    });

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            setLoading(true);
            const data = await settingsService.getSettings();
            setSettings(data);
            
            if (data.company) {
                resetCompany({
                    name: data.company.name || '',
                    name_bn: data.company.name_bn || '',
                    email: data.company.email || '',
                    phone: data.company.phone || '',
                    address: data.company.address || '',
                    bin: data.company.bin || '',
                    tin: data.company.tin || '',
                    trade_license: data.company.trade_license || '',
                    currency: data.company.currency || 'BDT',
                    timezone: data.company.timezone || 'Asia/Dhaka',
                    fiscal_year_start: data.company.fiscal_year_start || '',
                });
            }
            if (data.system) {
                resetSystem({
                    date_format: data.system.date_format || 'Y-m-d',
                    time_format: data.system.time_format || 'H:i:s',
                    language: data.system.language || 'en',
                });
            }
        } catch (error) {
            toast.error('Failed to load settings');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const onSubmitCompanyProfile = async (data) => {
        try {
            setLoading(true);
            await settingsService.updateCompanyProfile(data);
            toast.success('Company profile updated successfully');
            loadSettings();
        } catch (error) {
            toast.error('Failed to update company profile');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const onSubmitSystemSettings = async (data) => {
        try {
            setLoading(true);
            await settingsService.updateSystemSettings(data);
            toast.success('System settings updated successfully');
        } catch (error) {
            toast.error('Failed to update system settings');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading && !settings) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <PageHeader title="Settings" breadcrumbs={['Settings']} />

            <Grid container spacing={3}>
                {/* Company Profile */}
                <Grid item xs={12}>
                    <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                        <CardContent>
                            <Typography variant="h3" sx={{ mb: 1 }}>Company Profile</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                Configure company details and business information
                            </Typography>
                            
                            <form onSubmit={handleCompanySubmit(onSubmitCompanyProfile)}>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} md={6}>
                                        <Controller
                                            name="name"
                                            control={companyControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Company Name (English)"
                                                    fullWidth
                                                    required
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Controller
                                            name="name_bn"
                                            control={companyControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Company Name (Bengali)"
                                                    fullWidth
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Controller
                                            name="email"
                                            control={companyControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Email"
                                                    type="email"
                                                    fullWidth
                                                    required
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Controller
                                            name="phone"
                                            control={companyControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Phone"
                                                    fullWidth
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Controller
                                            name="address"
                                            control={companyControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Address"
                                                    fullWidth
                                                    multiline
                                                    rows={2}
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={4}>
                                        <Controller
                                            name="bin"
                                            control={companyControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="BIN Number"
                                                    fullWidth
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={4}>
                                        <Controller
                                            name="tin"
                                            control={companyControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="TIN Number"
                                                    fullWidth
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={4}>
                                        <Controller
                                            name="trade_license"
                                            control={companyControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Trade License"
                                                    fullWidth
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Controller
                                            name="currency"
                                            control={companyControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Currency"
                                                    fullWidth
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Controller
                                            name="timezone"
                                            control={companyControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Timezone"
                                                    fullWidth
                                                />
                                            )}
                                        />
                                    </Grid>
                                </Grid>

                                <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                                    <Button 
                                        type="submit" 
                                        variant="contained" 
                                        disabled={loading}
                                    >
                                        {loading ? <CircularProgress size={24} /> : 'Save Company Profile'}
                                    </Button>
                                    <Button 
                                        variant="outlined" 
                                        onClick={() => loadSettings()}
                                        disabled={loading}
                                    >
                                        Reset
                                    </Button>
                                </Box>
                            </form>
                        </CardContent>
                    </Card>
                </Grid>

                {/* System Settings */}
                <Grid item xs={12}>
                    <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                        <CardContent>
                            <Typography variant="h3" sx={{ mb: 1 }}>System Settings</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                Configure system preferences and formats
                            </Typography>

                            <Alert severity="info" sx={{ mb: 2 }}>
                                System settings are currently stored in application configuration. Changes will apply to the current session.
                            </Alert>
                            
                            <form onSubmit={handleSystemSubmit(onSubmitSystemSettings)}>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} md={4}>
                                        <Controller
                                            name="date_format"
                                            control={systemControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Date Format"
                                                    fullWidth
                                                    helperText="e.g., Y-m-d"
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={4}>
                                        <Controller
                                            name="time_format"
                                            control={systemControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Time Format"
                                                    fullWidth
                                                    helperText="e.g., H:i:s"
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={4}>
                                        <Controller
                                            name="language"
                                            control={systemControl}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Language"
                                                    fullWidth
                                                    select
                                                    SelectProps={{ native: true }}
                                                >
                                                    <option value="en">English</option>
                                                    <option value="bn">Bengali</option>
                                                </TextField>
                                            )}
                                        />
                                    </Grid>
                                </Grid>

                                <Box sx={{ mt: 3 }}>
                                    <Button 
                                        type="submit" 
                                        variant="contained"
                                        disabled={loading}
                                    >
                                        {loading ? <CircularProgress size={24} /> : 'Save System Settings'}
                                    </Button>
                                </Box>
                            </form>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default SettingsPage;
