import React from 'react';import { Box, Breadcrumbs, Button, Typography } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const PageHeader = ({ title, subtitle, actions = [], breadcrumbs = [] }) => {
    const normalizedActions = Array.isArray(actions) ? actions : actions ? [actions] : [];
    const hasElementActions = normalizedActions.some((action) => React.isValidElement(action));
    return (
        <Box sx={{ mb: 3 }}>
            {breadcrumbs.length > 0 && (
                <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 1 }}>
                    {breadcrumbs.map((crumb, index) => (
                        <Typography key={index} variant="caption" color="text.secondary">
                            {typeof crumb === 'string' ? crumb : crumb.label}
                        </Typography>
                    ))}
                </Breadcrumbs>
            )}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                    <Typography variant="h2">{title}</Typography>
                    {subtitle && (
                        <Typography variant="body2" color="text.secondary">
                            {subtitle}
                        </Typography>
                    )}
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    {hasElementActions
                        ? normalizedActions.map((action, index) => (
                              React.isValidElement(action) ? React.cloneElement(action, { key: action.key ?? index }) : null
                          ))
                        : normalizedActions.map((action) => (
                              <Button
                                  key={action.label}
                                  variant={action.variant || 'contained'}
                                  color={action.color || 'primary'}
                                  startIcon={action.icon}
                                  onClick={action.onClick}
                              >
                                  {action.label}
                              </Button>
                          ))}
                </Box>
            </Box>
        </Box>
    );
};

export default PageHeader;
