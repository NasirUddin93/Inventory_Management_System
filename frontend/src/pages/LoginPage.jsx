import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    TextField,
    Typography,
    CircularProgress,
    Alert,
} from '@mui/material';
import { Lock as LockIcon } from '@mui/icons-material';
import { authService } from '../services/authService';

export default function LoginPage() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!email || !password) {
            setError('Please enter email and password');
            setLoading(false);
            return;
        }

        const result = await authService.login(email, password);

        if (result.success) {
            toast.success('Login successful!');
            navigate('/');
        } else {
            setError(result.message || 'Login failed');
            toast.error(result.message);
        }

        setLoading(false);
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
        >
            <Container maxWidth="sm">
                <Card elevation={8}>
                    <CardContent sx={{ p: 4 }}>
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mb: 3,
                                gap: 1,
                            }}
                        >
                            <Box
                                sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <LockIcon sx={{ color: 'white', fontSize: 28 }} />
                            </Box>
                            <Typography variant="h4" fontWeight="bold">
                                IMS
                            </Typography>
                        </Box>

                        <Typography variant="h6" align="center" gutterBottom>
                            Inventory Management System
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            align="center"
                            sx={{ mb: 3 }}
                        >
                            Sign in to your account
                        </Typography>

                        {error && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {error}
                            </Alert>
                        )}

                        <Alert severity="info" sx={{ mb: 3 }}>
                            <Typography variant="caption">
                                <strong>Demo Account:</strong><br />
                                Email: admin@example.com<br />
                                Password: password
                            </Typography>
                        </Alert>

                        <form onSubmit={handleLogin} aria-label="Login form">
                            <TextField
                                fullWidth
                                label="Email Address"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                                margin="normal"
                                variant="outlined"
                                placeholder="admin@example.com"
                                autoFocus
                                inputProps={{
                                    'aria-label': 'Email address',
                                    'aria-required': true,
                                }}
                            />

                            <TextField
                                fullWidth
                                label="Password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={loading}
                                margin="normal"
                                variant="outlined"
                                placeholder="••••••"
                                inputProps={{
                                    'aria-label': 'Password',
                                    'aria-required': true,
                                }}
                            />

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                sx={{ mt: 3, mb: 2 }}
                                disabled={loading}
                                onClick={handleLogin}
                                aria-busy={loading}
                                aria-label={loading ? 'Signing in...' : 'Sign in button'}
                            >
                                {loading ? (
                                    <>
                                        <CircularProgress size={20} sx={{ mr: 1 }} />
                                        Signing in...
                                    </>
                                ) : (
                                    'Sign In'
                                )}
                            </Button>
                        </form>

                        <Typography variant="caption" color="text.secondary" align="center" display="block" sx={{ mt: 3 }}>
                            © 2026 Inventory Management System. All rights reserved.
                        </Typography>
                    </CardContent>
                </Card>
            </Container>
        </Box>
    );
}
