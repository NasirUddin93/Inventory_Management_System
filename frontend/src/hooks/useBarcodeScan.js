import { useEffect, useState, useRef } from 'react';

/**
 * useBarcodeScan Hook
 * 
 * Handles barcode scanner input by monitoring for rapid character input
 * (typical of barcode scanners).
 * 
 * Barcode scanners typically:
 * 1. Input all characters very quickly (100+ chars/sec)
 * 2. Send ENTER key at the end
 * 3. Work like a keyboard input
 * 
 * Usage:
 * const { scannedBarcode, clearBarcode } = useBarcodeScan(onBarcodeScanned);
 * 
 * @param {Function} callback - Called when barcode is scanned: callback(barcode)
 * @param {number} timeout - Timeout in ms to detect end of scan (default: 100)
 */
export const useBarcodeScan = (callback, timeout = 100) => {
    const [scannedBarcode, setScannedBarcode] = useState('');
    const barcodeBuffer = useRef('');
    const timerRef = useRef(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            // Only capture printable characters (not modifier keys)
            if (e.key === 'Enter' && barcodeBuffer.current) {
                // Barcode complete
                e.preventDefault();
                const barcode = barcodeBuffer.current;
                barcodeBuffer.current = '';
                setScannedBarcode(barcode);
                
                // Call the callback
                if (callback) {
                    callback(barcode);
                }
            } else if (e.key === 'Escape') {
                // Clear barcode on Escape
                barcodeBuffer.current = '';
                setScannedBarcode('');
            } else if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
                // Add character to buffer
                barcodeBuffer.current += e.key;
                
                // Reset timer
                clearTimeout(timerRef.current);
                timerRef.current = setTimeout(() => {
                    // Timeout - probably not a barcode scanner (normal user typing)
                    barcodeBuffer.current = '';
                }, timeout);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            clearTimeout(timerRef.current);
        };
    }, [callback, timeout]);

    const clearBarcode = () => {
        barcodeBuffer.current = '';
        setScannedBarcode('');
        clearTimeout(timerRef.current);
    };

    return {
        scannedBarcode,
        clearBarcode,
        isScanning: barcodeBuffer.current.length > 0,
    };
};

export default useBarcodeScan;
