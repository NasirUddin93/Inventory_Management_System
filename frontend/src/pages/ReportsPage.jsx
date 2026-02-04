import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, Grid, TextField, Typography, Button, CircularProgress, Alert, Table, TableBody, TableCell, TableHead, TableRow, Dialog, DialogTitle, DialogContent, DialogActions, Select, MenuItem, FormControl, InputLabel, Chip, Divider, IconButton, TableContainer, Paper } from '@mui/material';
import { toast } from 'react-toastify';
import { Assessment, Download, Print, FilterList, Close, PictureAsPdf, Description } from '@mui/icons-material';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Document, Packer, Paragraph, Table as DocxTable, TableCell as DocxTableCell, TableRow as DocxTableRow, WidthType, AlignmentType, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';
import PageHeader from '../components/PageHeader';
import { reportService } from '../services/reportService';
import { masterService } from '../services/masterService';

const ReportsPage = () => {
    const [loading, setLoading] = useState(false);
    const [reportData, setReportData] = useState(null);
    const [reportType, setReportType] = useState(null);
    const [reportTitle, setReportTitle] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [warehouses, setWarehouses] = useState([]);
    const [items, setItems] = useState([]);
    
    const [stockMovementFilters, setStockMovementFilters] = useState({
        from_date: '',
        to_date: '',
        item_id: '',
        warehouse_id: '',
    });
    const [vatFilters, setVatFilters] = useState({
        quarter: '',
        year: new Date().getFullYear(),
    });
    const [purchaseAnalyticsFilters, setPurchaseAnalyticsFilters] = useState({
        from_date: '',
        to_date: '',
    });
    const [salesAnalyticsFilters, setSalesAnalyticsFilters] = useState({
        from_date: '',
        to_date: '',
    });

    useEffect(() => {
        loadMetadata();
    }, []);

    const loadMetadata = async () => {
        try {
            const [warehousesData, itemsData] = await Promise.all([
                masterService.getWarehouses(),
                masterService.getItems(),
            ]);
            setWarehouses(Array.isArray(warehousesData) ? warehousesData : []);
            setItems(Array.isArray(itemsData) ? itemsData : []);
        } catch (error) {
            console.error('Failed to load metadata', error);
        }
    };

    const handleStockMovementFilterChange = (field, value) => {
        setStockMovementFilters(prev => ({ ...prev, [field]: value }));
    };

    const handleVatFilterChange = (field, value) => {
        setVatFilters(prev => ({ ...prev, [field]: value }));
    };

    const generateStockMovementReport = async () => {
        try {
            setLoading(true);
            const data = await reportService.getStockMovement(stockMovementFilters);
            setReportData(Array.isArray(data) ? data : data?.data || []);
            setReportType('stock-movement');
            setReportTitle('Stock Movement Report');
            setOpenDialog(true);
            toast.success('Stock movement report generated successfully');
        } catch (error) {
            toast.error('Failed to generate stock movement report');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const generateVatReport = async () => {
        try {
            setLoading(true);
            const data = await reportService.getVatSummary(vatFilters);
            setReportData(Array.isArray(data) ? data : data?.data || []);
            setReportType('vat-summary');
            setReportTitle('VAT Summary Report');
            setOpenDialog(true);
            toast.success('VAT summary report generated successfully');
        } catch (error) {
            toast.error('Failed to generate VAT summary report');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const generateLowStockReport = async () => {
        try {
            setLoading(true);
            const data = await reportService.getLowStock();
            setReportData(Array.isArray(data) ? data : data?.data || []);
            setReportType('low-stock');
            setReportTitle('Low Stock Items Report');
            setOpenDialog(true);
            toast.success('Low stock report generated');
        } catch (error) {
            toast.error('Failed to generate report');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const generateInventoryValuationReport = async () => {
        try {
            setLoading(true);
            const data = await reportService.getInventoryValuation();
            setReportData(Array.isArray(data) ? data : data?.data || []);
            setReportType('inventory-valuation');
            setReportTitle('Inventory Valuation Report');
            setOpenDialog(true);
            toast.success('Inventory valuation report generated');
        } catch (error) {
            toast.error('Failed to generate report');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const generatePurchaseAnalyticsReport = async () => {
        try {
            setLoading(true);
            const data = await reportService.getPurchaseAnalytics(purchaseAnalyticsFilters);
            setReportData(Array.isArray(data) ? data : data?.data || []);
            setReportType('purchase-analytics');
            setReportTitle('Purchase Analytics Report');
            setOpenDialog(true);
            toast.success('Purchase analytics report generated');
        } catch (error) {
            toast.error('Failed to generate report');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const generateSalesAnalyticsReport = async () => {
        try {
            setLoading(true);
            const data = await reportService.getSalesAnalytics(salesAnalyticsFilters);
            setReportData(Array.isArray(data) ? data : data?.data || []);
            setReportType('sales-analytics');
            setReportTitle('Sales Analytics Report');
            setOpenDialog(true);
            toast.success('Sales analytics report generated');
        } catch (error) {
            toast.error('Failed to generate report');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const generateStockSummaryReport = async () => {
        try {
            setLoading(true);
            const data = await reportService.getStockSummary();
            setReportData(Array.isArray(data) ? data : data?.data || []);
            setReportType('stock-summary');
            setReportTitle('Stock Summary Report');
            setOpenDialog(true);
            toast.success('Stock summary report generated');
        } catch (error) {
            toast.error('Failed to generate report');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const exportCSV = (data, filename) => {
        if (!data || data.length === 0) {
            toast.warning('No data to export');
            return;
        }

        const headers = Object.keys(data[0]);
        const csv = [
            headers.join(','),
            ...data.map(row => headers.map(header => {
                const value = row[header];
                if (typeof value === 'string' && value.includes(',')) {
                    return `"${value}"`;
                }
                return value ?? '';
            }).join(','))
        ].join('\n');

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
        toast.success('Report exported as CSV');
    };

    const exportJSON = (data, filename) => {
        if (!data || data.length === 0) {
            toast.warning('No data to export');
            return;
        }

        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        window.URL.revokeObjectURL(url);
        toast.success('Report exported as JSON');
    };

    const handlePrint = () => {
        window.print();
        toast.info('Printing report...');
    };

    const exportPDF = (data, filename, title) => {
        if (!data || data.length === 0) {
            toast.warning('No data to export');
            return;
        }

        try {
            const doc = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: 'a4'
            });
            
            // Add title
            doc.setFontSize(18);
            doc.setTextColor(40);
            doc.text(title || 'Report', 14, 20);
            
            // Add generation date
            doc.setFontSize(10);
            doc.setTextColor(100);
            doc.text(`Generated: ${new Date().toLocaleString('en-GB')}`, 14, 28);
            
            // Prepare table data - safely handle any data structure
            const firstRow = data[0];
            if (!firstRow || typeof firstRow !== 'object') {
                toast.error('Invalid data structure for PDF export');
                return;
            }

            const headers = Object.keys(firstRow).filter(key => !key.startsWith('_'));
            const tableData = data.map(row => 
                headers.map(header => {
                    const value = row[header];
                    if (value === null || value === undefined) return '-';
                    if (typeof value === 'object') return JSON.stringify(value);
                    return String(value);
                })
            );
            
            // Only add table if there's data
            if (tableData.length === 0) {
                toast.warning('No data available for PDF export');
                return;
            }

            // Simple table drawing using jsPDF
            const pageHeight = doc.internal.pageSize.getHeight();
            const pageWidth = doc.internal.pageSize.getWidth();
            const margin = 14;
            const colWidth = (pageWidth - 2 * margin) / headers.length;
            let currentY = 35;
            const lineHeight = 5;
            const maxRowsPerPage = Math.floor((pageHeight - currentY - 20) / lineHeight);
            
            // Draw header row
            doc.setFillColor(25, 118, 210);
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(8);
            doc.setFont(undefined, 'bold');
            
            headers.forEach((header, i) => {
                const text = header.replace(/_/g, ' ').toUpperCase();
                doc.rect(margin + i * colWidth, currentY - lineHeight + 0.5, colWidth, lineHeight, 'F');
                doc.text(text, margin + i * colWidth + 1, currentY - 1, { maxWidth: colWidth - 2 });
            });
            
            currentY += lineHeight;
            
            // Draw data rows
            doc.setTextColor(0, 0, 0);
            doc.setFont(undefined, 'normal');
            let rowsOnThisPage = 0;
            
            tableData.forEach((row, rowIndex) => {
                // Check if we need a new page
                if (rowsOnThisPage >= maxRowsPerPage) {
                    doc.addPage();
                    currentY = margin + lineHeight;
                    rowsOnThisPage = 0;
                    
                    // Redraw header on new page
                    doc.setFillColor(25, 118, 210);
                    doc.setTextColor(255, 255, 255);
                    doc.setFont(undefined, 'bold');
                    headers.forEach((header, i) => {
                        const text = header.replace(/_/g, ' ').toUpperCase();
                        doc.rect(margin + i * colWidth, currentY - lineHeight + 0.5, colWidth, lineHeight, 'F');
                        doc.text(text, margin + i * colWidth + 1, currentY - 1, { maxWidth: colWidth - 2 });
                    });
                    currentY += lineHeight;
                    doc.setTextColor(0, 0, 0);
                    doc.setFont(undefined, 'normal');
                }
                
                // Draw row with alternating background
                if (rowIndex % 2 === 1) {
                    doc.setFillColor(245, 245, 245);
                    doc.rect(margin, currentY - lineHeight + 0.5, pageWidth - 2 * margin, lineHeight, 'F');
                }
                
                // Draw cell borders
                headers.forEach((header, i) => {
                    doc.rect(margin + i * colWidth, currentY - lineHeight + 0.5, colWidth, lineHeight);
                    doc.text(row[i], margin + i * colWidth + 1, currentY - 1, { maxWidth: colWidth - 2 });
                });
                
                currentY += lineHeight;
                rowsOnThisPage++;
            });
            
            // Add footer with page numbers on all pages
            const pageCount = doc.internal.getNumberOfPages();
            for (let i = 1; i <= pageCount; i++) {
                doc.setPage(i);
                doc.setFontSize(8);
                doc.setTextColor(150);
                doc.text(
                    `Page ${i} of ${pageCount}`,
                    pageWidth / 2,
                    pageHeight - 10,
                    { align: 'center' }
                );
            }
            
            // Convert to blob and download
            const pdfBlob = doc.output('blob');
            const downloadFileName = `${filename}-${new Date().toISOString().split('T')[0]}.pdf`;
            saveAs(pdfBlob, downloadFileName);
            toast.success('Report exported as PDF');
        } catch (error) {
            console.error('PDF export error:', error);
            console.error('Data being exported:', data);
            toast.error('PDF Export Error: ' + (error.message || 'Unknown error'));
        }
    };

    const exportWord = async (data, filename, title) => {
        if (!data || data.length === 0) {
            toast.warning('No data to export');
            return;
        }

        try {
            const firstRow = data[0];
            if (!firstRow || typeof firstRow !== 'object') {
                toast.error('Invalid data structure for Word export');
                return;
            }

            const headers = Object.keys(firstRow).filter(key => !key.startsWith('_'));
            
            // Create table rows
            const tableRows = [
                // Header row
                new DocxTableRow({
                    children: headers.map(header => 
                        new DocxTableCell({
                            children: [new Paragraph({
                                text: header.replace(/_/g, ' ').toUpperCase(),
                                alignment: AlignmentType.CENTER,
                                bold: true,
                            })],
                            shading: {
                                fill: "1976D2",
                                color: "FFFFFF",
                            },
                        })
                    ),
                }),
                // Data rows
                ...data.map(row => 
                    new DocxTableRow({
                        children: headers.map(header => {
                            const value = row[header];
                            let displayValue = '-';
                            if (value !== null && value !== undefined) {
                                if (typeof value === 'object') {
                                    displayValue = JSON.stringify(value);
                                } else {
                                    displayValue = String(value);
                                }
                            }
                            return new DocxTableCell({
                                children: [new Paragraph({
                                    text: displayValue,
                                })],
                            });
                        }),
                    })
                ),
            ];

            const doc = new Document({
                sections: [{
                    properties: {},
                    children: [
                        new Paragraph({
                            text: title || 'Report',
                            heading: HeadingLevel.HEADING_1,
                            spacing: {
                                after: 200,
                            },
                        }),
                        new Paragraph({
                            text: `Generated: ${new Date().toLocaleString('en-GB')}`,
                            spacing: {
                                after: 400,
                            },
                        }),
                        new DocxTable({
                            rows: tableRows,
                            width: {
                                size: 100,
                                type: WidthType.PERCENTAGE,
                            },
                        }),
                    ],
                }],
            });

            const blob = await Packer.toBlob(doc);
            saveAs(blob, `${filename}-${new Date().toISOString().split('T')[0]}.docx`);
            toast.success('Report exported as Word document');
        } catch (error) {
            console.error('Word export error:', error);
            console.error('Data being exported:', data);
            toast.error('Word Export Error: ' + (error.message || 'Unknown error'));
        }
    };

    const renderReportTable = () => {
        if (!reportData || reportData.length === 0) {
            return (
                <Alert severity="warning">
                    No data available for this report. Try adjusting your filters.
                </Alert>
            );
        }

        const headers = Object.keys(reportData[0]);
        return (
            <TableContainer component={Paper} sx={{ maxHeight: 500 }}>
                <Table size="small" stickyHeader>
                    <TableHead>
                        <TableRow>
                            {headers.map(header => (
                                <TableCell 
                                    key={header} 
                                    sx={{ 
                                        fontWeight: 'bold', 
                                        backgroundColor: '#1976d2',
                                        color: 'white',
                                        textTransform: 'capitalize'
                                    }}
                                >
                                    {header.replace(/_/g, ' ')}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {reportData.map((row, idx) => (
                            <TableRow 
                                key={idx}
                                hover
                                sx={{ '&:nth-of-type(even)': { backgroundColor: '#f5f5f5' } }}
                            >
                                {headers.map(header => (
                                    <TableCell key={`${idx}-${header}`}>
                                        {row[header] ?? '-'}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        );
    };

    return (
        <Box>
            <PageHeader 
                title="Reports & Analytics" 
                subtitle="Generate comprehensive business reports with export capabilities" 
            />
            
            <Alert severity="info" sx={{ mb: 3 }} icon={<Assessment />}>
                Select filters and click <strong>Generate</strong> to view report data. Export options: 
                <Chip label="CSV" size="small" sx={{ ml: 1, mr: 0.5 }} icon={<Download />} />
                <Chip label="JSON" size="small" sx={{ mr: 0.5 }} icon={<Download />} />
                <Chip label="PDF" size="small" sx={{ mr: 0.5 }} color="error" icon={<PictureAsPdf />} />
                <Chip label="Word" size="small" color="info" icon={<Description />} />
            </Alert>

            {/* Inventory Reports Section */}
            <Typography variant="h4" sx={{ mb: 2, mt: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Assessment /> Inventory Reports
            </Typography>
            <Divider sx={{ mb: 2 }} />
            
            <Grid container spacing={3}>
                <Grid item xs={12} md={6} lg={4}>
                    <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #1976d2' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                Stock Movement
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Track stock movements with date range and filters
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 2 }}>
                                <TextField 
                                    type="date" 
                                    label="From Date" 
                                    value={stockMovementFilters.from_date}
                                    onChange={(e) => handleStockMovementFilterChange('from_date', e.target.value)}
                                    InputLabelProps={{ shrink: true }} 
                                    size="small"
                                    fullWidth
                                />
                                <TextField 
                                    type="date" 
                                    label="To Date" 
                                    value={stockMovementFilters.to_date}
                                    onChange={(e) => handleStockMovementFilterChange('to_date', e.target.value)}
                                    InputLabelProps={{ shrink: true }} 
                                    size="small"
                                    fullWidth
                                />
                                <FormControl size="small" fullWidth>
                                    <InputLabel>Warehouse (Optional)</InputLabel>
                                    <Select
                                        value={stockMovementFilters.warehouse_id}
                                        onChange={(e) => handleStockMovementFilterChange('warehouse_id', e.target.value)}
                                        label="Warehouse (Optional)"
                                    >
                                        <MenuItem value="">All Warehouses</MenuItem>
                                        {warehouses.map((wh) => (
                                            <MenuItem key={wh.id} value={wh.id}>
                                                {wh.name_en || wh.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                                <FormControl size="small" fullWidth>
                                    <InputLabel>Item (Optional)</InputLabel>
                                    <Select
                                        value={stockMovementFilters.item_id}
                                        onChange={(e) => handleStockMovementFilterChange('item_id', e.target.value)}
                                        label="Item (Optional)"
                                    >
                                        <MenuItem value="">All Items</MenuItem>
                                        {items.map((item) => (
                                            <MenuItem key={item.id} value={item.id}>
                                                {item.name_en || item.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                            <Button 
                                variant="contained" 
                                onClick={generateStockMovementReport}
                                disabled={loading}
                                fullWidth
                                startIcon={loading ? <CircularProgress size={20} /> : <FilterList />}
                            >
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={6} lg={4}>
                    <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #2e7d32' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                Stock Summary
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Current stock levels across all warehouses
                            </Typography>
                            <Box sx={{ minHeight: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                                <Typography variant="body2" color="text.secondary" align="center">
                                    No filters required.<br/>
                                    Generate to view complete stock summary.
                                </Typography>
                            </Box>
                            <Button 
                                variant="contained" 
                                color="success"
                                onClick={generateStockSummaryReport}
                                disabled={loading}
                                fullWidth
                                startIcon={loading ? <CircularProgress size={20} /> : <Assessment />}
                            >
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={6} lg={4}>
                    <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #ed6c02' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                Low Stock Alerts
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Items below reorder level requiring attention
                            </Typography>
                            <Box sx={{ minHeight: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                                <Typography variant="body2" color="text.secondary" align="center">
                                    No filters required.<br/>
                                    Shows all items below minimum stock levels.
                                </Typography>
                            </Box>
                            <Button 
                                variant="contained"
                                color="warning"
                                onClick={generateLowStockReport}
                                disabled={loading}
                                fullWidth
                                startIcon={loading ? <CircularProgress size={20} /> : <Assessment />}
                            >
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={6} lg={4}>
                    <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #9c27b0' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                Inventory Valuation
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Current inventory value by warehouse and category
                            </Typography>
                            <Box sx={{ minHeight: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                                <Typography variant="body2" color="text.secondary" align="center">
                                    No filters required.<br/>
                                    Calculate total inventory value across all locations.
                                </Typography>
                            </Box>
                            <Button 
                                variant="contained"
                                color="secondary"
                                onClick={generateInventoryValuationReport}
                                disabled={loading}
                                fullWidth
                                startIcon={loading ? <CircularProgress size={20} /> : <Assessment />}
                            >
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Financial Reports Section */}
            <Typography variant="h4" sx={{ mb: 2, mt: 4, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Assessment /> Financial & Analytics Reports
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #0288d1' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                Purchase Analytics
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Analyze purchase orders and supplier performance
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                                <TextField 
                                    type="date" 
                                    label="From Date" 
                                    value={purchaseAnalyticsFilters.from_date}
                                    onChange={(e) => setPurchaseAnalyticsFilters(prev => ({ ...prev, from_date: e.target.value }))}
                                    InputLabelProps={{ shrink: true }} 
                                    size="small"
                                    fullWidth
                                />
                                <TextField 
                                    type="date" 
                                    label="To Date" 
                                    value={purchaseAnalyticsFilters.to_date}
                                    onChange={(e) => setPurchaseAnalyticsFilters(prev => ({ ...prev, to_date: e.target.value }))}
                                    InputLabelProps={{ shrink: true }} 
                                    size="small"
                                    fullWidth
                                />
                            </Box>
                            <Button 
                                variant="contained"
                                onClick={generatePurchaseAnalyticsReport}
                                disabled={loading}
                                fullWidth
                                startIcon={loading ? <CircularProgress size={20} /> : <Assessment />}
                            >
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #388e3c' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                Sales Analytics
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Analyze sales orders and customer trends
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                                <TextField 
                                    type="date" 
                                    label="From Date" 
                                    value={salesAnalyticsFilters.from_date}
                                    onChange={(e) => setSalesAnalyticsFilters(prev => ({ ...prev, from_date: e.target.value }))}
                                    InputLabelProps={{ shrink: true }} 
                                    size="small"
                                    fullWidth
                                />
                                <TextField 
                                    type="date" 
                                    label="To Date" 
                                    value={salesAnalyticsFilters.to_date}
                                    onChange={(e) => setSalesAnalyticsFilters(prev => ({ ...prev, to_date: e.target.value }))}
                                    InputLabelProps={{ shrink: true }} 
                                    size="small"
                                    fullWidth
                                />
                            </Box>
                            <Button 
                                variant="contained"
                                color="success"
                                onClick={generateSalesAnalyticsReport}
                                disabled={loading}
                                fullWidth
                                startIcon={loading ? <CircularProgress size={20} /> : <Assessment />}
                            >
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #d32f2f' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                VAT Summary (NBR)
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                VAT calculation for National Board of Revenue compliance
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                                <FormControl size="small" fullWidth>
                                    <InputLabel>Quarter</InputLabel>
                                    <Select
                                        value={vatFilters.quarter}
                                        onChange={(e) => handleVatFilterChange('quarter', e.target.value)}
                                        label="Quarter"
                                    >
                                        <MenuItem value="">All</MenuItem>
                                        <MenuItem value="Q1">Q1 (Jan-Mar)</MenuItem>
                                        <MenuItem value="Q2">Q2 (Apr-Jun)</MenuItem>
                                        <MenuItem value="Q3">Q3 (Jul-Sep)</MenuItem>
                                        <MenuItem value="Q4">Q4 (Oct-Dec)</MenuItem>
                                    </Select>
                                </FormControl>
                                <TextField 
                                    type="number"
                                    label="Year" 
                                    value={vatFilters.year}
                                    onChange={(e) => handleVatFilterChange('year', e.target.value)}
                                    size="small"
                                    fullWidth
                                />
                            </Box>
                            <Button 
                                variant="contained"
                                color="error"
                                onClick={generateVatReport}
                                disabled={loading}
                                fullWidth
                                startIcon={loading ? <CircularProgress size={20} /> : <Assessment />}
                            >
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Report Display Dialog */}
            <Dialog 
                open={openDialog} 
                onClose={() => setOpenDialog(false)}
                maxWidth="xl"
                fullWidth
            >
                <DialogTitle sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    backgroundColor: '#1976d2',
                    color: 'white'
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Assessment />
                        <Typography variant="h6">{reportTitle}</Typography>
                        {reportData && reportData.length > 0 && (
                            <Chip 
                                label={`${reportData.length} Records`} 
                                size="small" 
                                sx={{ ml: 2, backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
                            />
                        )}
                    </Box>
                    <IconButton 
                        onClick={() => setOpenDialog(false)}
                        sx={{ color: 'white' }}
                    >
                        <Close />
                    </IconButton>
                </DialogTitle>
                <DialogContent sx={{ pt: 3 }}>
                    <Box sx={{ mb: 2, p: 2, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                            Generated on: {new Date().toLocaleString('en-GB', { 
                                day: '2-digit', 
                                month: 'short', 
                                year: 'numeric', 
                                hour: '2-digit', 
                                minute: '2-digit' 
                            })}
                        </Typography>
                    </Box>
                    {renderReportTable()}
                </DialogContent>
                <DialogActions sx={{ px: 3, py: 2, backgroundColor: '#f5f5f5', gap: 1 }}>
                    <Button 
                        onClick={() => exportCSV(reportData, reportType)}
                        startIcon={<Download />}
                        variant="outlined"
                        size="small"
                    >
                        CSV
                    </Button>
                    <Button 
                        onClick={() => exportJSON(reportData, reportType)}
                        startIcon={<Download />}
                        variant="outlined"
                        size="small"
                    >
                        JSON
                    </Button>
                    <Button 
                        onClick={() => exportPDF(reportData, reportType, reportTitle)}
                        startIcon={<PictureAsPdf />}
                        variant="outlined"
                        color="error"
                        size="small"
                    >
                        PDF
                    </Button>
                    <Button 
                        onClick={() => exportWord(reportData, reportType, reportTitle)}
                        startIcon={<Description />}
                        variant="outlined"
                        color="info"
                        size="small"
                    >
                        Word
                    </Button>
                    <Box sx={{ flexGrow: 1 }} />
                    <Button 
                        onClick={handlePrint}
                        startIcon={<Print />}
                        variant="outlined"
                        size="small"
                    >
                        Print
                    </Button>
                    <Button 
                        onClick={() => setOpenDialog(false)} 
                        variant="contained"
                        size="small"
                    >
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default ReportsPage;
