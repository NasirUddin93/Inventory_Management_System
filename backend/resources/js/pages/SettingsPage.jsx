import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import PageHeader from '../components/PageHeader';

const SettingsPage = () => {
    return (
        <Box>
            <PageHeader title="Settings" breadcrumbs={['Settings']} />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Typography variant="h3">Company Profile</Typography>
                    <Typography variant="body2" color="text.secondary">
                        Configure company details, users, roles, and system preferences.
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
};

export default SettingsPage;
