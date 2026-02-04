import React from 'react';
import {
    Alert,
    Box,
    Dialog,
    DialogContent,
    DialogTitle,
    LinearProgress,
    Typography,
} from '@mui/material';
import { CameraAlt, CheckCircle } from '@mui/icons-material';

/**
 * BarcodeScannerStatus Component
 * 
 * Visual indicator showing barcode scanner status and last scanned code
 */
export const BarcodeScannerStatus = ({ 
    isScanning = false, 
    lastScanned = '', 
    isVisible = true 
}) => {
    if (!isVisible) return null;

    return (
        <Box sx={{ position: 'fixed', bottom: 20, right: 20, zIndex: 999 }}>
            {isScanning && (
                <Alert 
                    severity="info" 
                    icon={<CameraAlt />}
                    sx={{ mb: 1, minWidth: 250 }}
                >
                    <Typography variant="body2">
                        Barcode scanner ready...
                    </Typography>
                    <LinearProgress sx={{ mt: 1 }} />
                </Alert>
            )}
            
            {lastScanned && !isScanning && (
                <Alert 
                    severity="success" 
                    icon={<CheckCircle />}
                    sx={{ minWidth: 250 }}
                    onClose={() => {}}
                >
                    <Typography variant="body2">
                        <strong>Scanned:</strong> {lastScanned}
                    </Typography>
                </Alert>
            )}
        </Box>
    );
};

/**
 * BarcodeScanDialog Component
 * 
 * Dialog for manual barcode entry if scanner is not available
 */
export const BarcodeScanDialog = ({ 
    open = false, 
    onClose = () => {}, 
    onScan = () => {} 
}) => {
    const [barcode, setBarcode] = React.useState('');

    const handleScan = () => {
        if (barcode.trim()) {
            onScan(barcode);
            setBarcode('');
            onClose();
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleScan();
        }
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle>Manual Barcode Entry</DialogTitle>
            <DialogContent sx={{ pt: 2 }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <input
                        type="text"
                        value={barcode}
                        onChange={(e) => setBarcode(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Scan or enter barcode..."
                        autoFocus
                        style={{
                            flex: 1,
                            padding: '10px 12px',
                            fontSize: '16px',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                        }}
                    />
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default BarcodeScannerStatus;
