import React from 'react';
import { Box, Typography } from '@mui/material';

const NotFoundPage = () => (
    <Box sx={{ mt: 10, textAlign: 'center' }}>
        <Typography variant="h2">Page not found</Typography>
        <Typography variant="body1" color="text.secondary">
            The page you are looking for does not exist.
        </Typography>
    </Box>
);

export default NotFoundPage;
