import React from 'react';
import { Box, Typography, Button } from '@mui/material';

/**
 * Error Boundary component to catch and display render errors
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            p: 3,
            backgroundColor: '#f5f5f5',
          }}
        >
          <Typography variant="h4" gutterBottom>
            ❌ Application Error
          </Typography>
          <Typography variant="body1" color="error" paragraph>
            {this.state.error?.message || 'An unexpected error occurred'}
          </Typography>
          <Typography
            variant="body2"
            component="pre"
            sx={{
              backgroundColor: '#fff',
              p: 2,
              borderRadius: 1,
              overflow: 'auto',
              maxWidth: '100%',
              maxHeight: '300px',
            }}
          >
            {this.state.error?.stack}
          </Typography>
          <Button
            variant="contained"
            onClick={() => window.location.reload()}
            sx={{ mt: 2 }}
          >
            Reload Page
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
