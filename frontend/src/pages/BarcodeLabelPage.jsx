import React, { useState, useEffect, useRef } from 'react';
import {
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    Grid,
    InputLabel,
    MenuItem,
    Select,
    Typography,
    Alert,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Checkbox,
} from '@mui/material';
import { Print, Download, Refresh } from '@mui/icons-material';
import { toast } from 'react-toastify';
import JsBarcode from 'jsbarcode';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';
import PageHeader from '../components/PageHeader';
import { masterService } from '../services/masterService';

const BarcodeLabelPage = () => {
    const [items, setItems] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [labelsPerRow, setLabelsPerRow] = useState(3);
    const [showPreview, setShowPreview] = useState(false);
    const barcodeContainerRef = useRef(null);

    useEffect(() => {
        loadItems();
    }, []);

    const loadItems = async () => {
        try {
            setLoading(true);
            const data = await masterService.getItems();
            setItems(Array.isArray(data) ? data : data?.data || []);
        } catch (error) {
            toast.error('Failed to load items');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSelectItem = (itemId) => {
        setSelectedItems(prev =>
            prev.includes(itemId)
                ? prev.filter(id => id !== itemId)
                : [...prev, itemId]
        );
    };

    const handleSelectAll = () => {
        if (selectedItems.length === items.length) {
            setSelectedItems([]);
        } else {
            setSelectedItems(items.map(item => item.id));
        }
    };

    const generateBarcodeSVG = (sku) => {
        return new Promise((resolve) => {
            const svg = document.createElement('svg');
            try {
                JsBarcode(svg, sku, {
                    format: 'CODE128',
                    width: 2,
                    height: 40,
                    margin: 5,
                    displayValue: false,
                });
                resolve(svg.outerHTML);
            } catch (error) {
                console.error('Barcode generation error:', error);
                resolve(null);
            }
        });
    };

    const handlePrintPreview = () => {
        if (selectedItems.length === 0) {
            toast.warning('Please select at least one item');
            return;
        }
        setShowPreview(true);
    };

    const handlePrint = () => {
        window.print();
        toast.info('Opening print dialog...');
    };

    const handleDownloadPDF = async () => {
        if (selectedItems.length === 0) {
            toast.warning('Please select at least one item');
            return;
        }

        try {
            setLoading(true);
            const selectedItemsList = items.filter(item => selectedItems.includes(item.id));
            
            const doc = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
            });

            const pageHeight = doc.internal.pageSize.getHeight();
            const pageWidth = doc.internal.pageSize.getWidth();
            const margin = 10;
            const labelWidth = (pageWidth - 3 * margin) / labelsPerRow;
            const labelHeight = 50; // Height per label
            let currentY = margin;
            let currentX = margin;
            let labelCount = 0;

            for (const item of selectedItemsList) {
                // Check if we need a new page
                if (currentY + labelHeight > pageHeight - margin) {
                    doc.addPage();
                    currentY = margin;
                    currentX = margin;
                }

                // Draw label border
                doc.setDrawColor(200);
                doc.rect(currentX, currentY, labelWidth, labelHeight);

                // Add item name
                doc.setFontSize(9);
                doc.setTextColor(0);
                const itemName = item.name_en || item.name || 'N/A';
                doc.text(itemName.substring(0, 15), currentX + 2, currentY + 6, { maxWidth: labelWidth - 4 });

                // Add SKU text
                doc.setFontSize(7);
                doc.setTextColor(100);
                doc.text(`SKU: ${item.sku}`, currentX + 2, currentY + 14);

                // Generate and add barcode
                try {
                    const barcodeCanvas = document.createElement('canvas');
                    JsBarcode(barcodeCanvas, item.sku, {
                        format: 'CODE128',
                        width: 1.5,
                        height: 25,
                        margin: 2,
                        displayValue: true,
                    });

                    const imgData = barcodeCanvas.toDataURL('image/png');
                    doc.addImage(imgData, 'PNG', currentX + 5, currentY + 17, labelWidth - 10, 20);
                } catch (error) {
                    console.error('Barcode image error:', error);
                }

                // Move to next label position
                labelCount++;
                if (labelCount % labelsPerRow === 0) {
                    currentX = margin;
                    currentY += labelHeight + 2;
                } else {
                    currentX += labelWidth + margin;
                }
            }

            // Download PDF
            doc.save(`barcode-labels-${new Date().toISOString().split('T')[0]}.pdf`);
            toast.success(`Generated PDF with ${selectedItemsList.length} barcode labels`);
        } catch (error) {
            console.error('PDF generation error:', error);
            toast.error('Failed to generate PDF: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const getSelectedItemsData = () => {
        return items.filter(item => selectedItems.includes(item.id));
    };

    return (
        <Box>
            <PageHeader
                title="Barcode Labels"
                subtitle="Generate and print barcode labels for items"
                icon={Print}
            />

            <Grid container spacing={3}>
                {/* Controls */}
                <Grid item xs={12}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                                <FormControl sx={{ minWidth: 150 }}>
                                    <InputLabel>Labels Per Row</InputLabel>
                                    <Select
                                        value={labelsPerRow}
                                        onChange={(e) => setLabelsPerRow(e.target.value)}
                                        label="Labels Per Row"
                                    >
                                        <MenuItem value={1}>1</MenuItem>
                                        <MenuItem value={2}>2</MenuItem>
                                        <MenuItem value={3}>3</MenuItem>
                                        <MenuItem value={4}>4</MenuItem>
                                    </Select>
                                </FormControl>

                                <Button
                                    variant="contained"
                                    startIcon={<Refresh />}
                                    onClick={loadItems}
                                    disabled={loading}
                                >
                                    Reload Items
                                </Button>

                                <Button
                                    variant="contained"
                                    color="success"
                                    startIcon={<Download />}
                                    onClick={handleDownloadPDF}
                                    disabled={selectedItems.length === 0 || loading}
                                >
                                    Download PDF
                                </Button>

                                <Button
                                    variant="outlined"
                                    startIcon={<Print />}
                                    onClick={handlePrint}
                                    disabled={selectedItems.length === 0}
                                >
                                    Print
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Items Selection */}
                <Grid item xs={12}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2 }}>
                                Select Items ({selectedItems.length} selected)
                            </Typography>

                            {loading ? (
                                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                    <CircularProgress />
                                </Box>
                            ) : items.length === 0 ? (
                                <Alert severity="warning">No items found</Alert>
                            ) : (
                                <TableContainer component={Paper}>
                                    <Table size="small">
                                        <TableHead>
                                            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                                <TableCell padding="checkbox">
                                                    <Checkbox
                                                        indeterminate={selectedItems.length > 0 && selectedItems.length < items.length}
                                                        checked={selectedItems.length === items.length && items.length > 0}
                                                        onChange={handleSelectAll}
                                                    />
                                                </TableCell>
                                                <TableCell>SKU</TableCell>
                                                <TableCell>Item Name</TableCell>
                                                <TableCell>Category</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {items.map((item) => (
                                                <TableRow
                                                    key={item.id}
                                                    hover
                                                    selected={selectedItems.includes(item.id)}
                                                >
                                                    <TableCell padding="checkbox">
                                                        <Checkbox
                                                            checked={selectedItems.includes(item.id)}
                                                            onChange={() => handleSelectItem(item.id)}
                                                        />
                                                    </TableCell>
                                                    <TableCell>{item.sku}</TableCell>
                                                    <TableCell>{item.name_en || item.name}</TableCell>
                                                    <TableCell>{item.category?.name_en || 'N/A'}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )}
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Print Preview Dialog */}
            <Dialog open={showPreview} onClose={() => setShowPreview(false)} maxWidth="md" fullWidth>
                <DialogTitle>Barcode Label Preview</DialogTitle>
                <DialogContent>
                    <Box
                        ref={barcodeContainerRef}
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: `repeat(${labelsPerRow}, 1fr)`,
                            gap: 2,
                            p: 2,
                            backgroundColor: '#fff',
                        }}
                    >
                        {getSelectedItemsData().map((item) => (
                            <BarcodeLabel key={item.id} item={item} />
                        ))}
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setShowPreview(false)}>Close</Button>
                    <Button
                        variant="contained"
                        startIcon={<Print />}
                        onClick={handlePrint}
                    >
                        Print
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

// Barcode Label Component
const BarcodeLabel = ({ item }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (canvasRef.current && item.sku) {
            try {
                JsBarcode(canvasRef.current, item.sku, {
                    format: 'CODE128',
                    width: 2,
                    height: 40,
                    margin: 5,
                    displayValue: true,
                });
            } catch (error) {
                console.error('Barcode generation error:', error);
            }
        }
    }, [item.sku]);

    return (
        <Paper
            sx={{
                p: 2,
                border: '2px dashed #ccc',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1,
                pageBreakInside: 'avoid',
            }}
        >
            <Typography variant="body2" sx={{ fontWeight: 'bold', textAlign: 'center', fontSize: '0.85rem' }}>
                {(item.name_en || item.name || 'N/A').substring(0, 20)}
            </Typography>
            <Typography variant="caption" sx={{ color: '#666' }}>
                {item.sku}
            </Typography>
            <canvas ref={canvasRef} style={{ maxWidth: '100%' }} />
        </Paper>
    );
};

export default BarcodeLabelPage;
