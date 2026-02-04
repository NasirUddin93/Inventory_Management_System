import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const StatCard = ({ title, value, helper, icon }) => {
    return (
        <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
            <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                        <Typography variant="body2" color="text.secondary">
                            {title}
                        </Typography>
                        <Typography variant="h3" sx={{ mt: 1 }}>
                            {value}
                        </Typography>
                        {helper && (
                            <Typography variant="caption" color="text.secondary">
                                {helper}
                            </Typography>
                        )}
                    </Box>
                    {icon && <Box>{icon}</Box>}
                </Box>
            </CardContent>
        </Card>
    );
};

export default StatCard;
