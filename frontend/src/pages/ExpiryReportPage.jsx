import React, { useState, useEffect } from 'react';
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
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
    Alert,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Paper,
    Typography,
} from '@mui/material';
import { Download, Print, FilterList } from '@mui/icons-material';
import { toast } from 'react-toastify';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';
import PageHeader from '../components/PageHeader';
import { reportService } from '../services/reportService';
import { masterService } from '../services/masterService';

const ExpiryReportPage = () => {
    const [loading, setLoading] = useState(false);
    const [reportData, setReportData] = useState([]);
    const [warehouses, setWarehouses] = useState([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [filters, setFilters] = useState({
        days: 30,
        warehouse_id: '',
    });

    useEffect(() => {
        loadWarehouses();
    }, []);

    const loadWarehouses = async () => {
        try {
            const data = await masterService.getWarehouses();
            setWarehouses(Array.isArray(data) ? data : data?.data || []);
        } catch (error) {
            console.error('Failed to load warehouses', error);
        }
    };

    const generateReport = async () => {
        try {
            setLoading(true);
            const data = await reportService.getExpiryReport(filters);
            setReportData(Array.isArray(data) ? data : data?.data || []);
            setOpenDialog(true);
            toast.success('Expiry report generated successfully');
        } catch (error) {
            toast.error('Failed to generate expiry report');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            'Expired': '#d32f2f',
            'Critical': '#f57c00',
            'Urgent': '#ff9800',
            'Warning': '#ffb300',
        };
        return colors[status] || '#757575';
    };

    const exportPDF = () => {
        if (reportData.length === 0) {
            toast.warning('No data to export');
            return;
        }

        try {
            const doc = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: 'a4',
            });

            // Add title
            doc.setFontSize(18);
            doc.setTextColor(40);
            doc.text('Batch Expiry Report', 14, 20);

            // Add generation date
            doc.setFontSize(10);
            doc.setTextColor(100);
            doc.text(`Generated: ${new Date().toLocaleString('en-GB')}`, 14, 28);

            // Prepare table
            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();
            const margin = 14;
            const colWidth = (pageWidth - 2 * margin) / 8;
            let currentY = 35;
            const lineHeight = 5;

            // Header
            doc.setFillColor(25, 118, 210);
            doc.setTextColor(255, 255, 255);
            doc.setFont(undefined, 'bold');
            doc.setFontSize(8);

            const headers = ['Batch #', 'SKU', 'Item', 'Mfg Date', 'Exp Date', 'Days Left', 'Qty', 'Warehouse'];
            headers.forEach((header, i) => {
                doc.rect(margin + i * colWidth, currentY - lineHeight + 0.5, colWidth, lineHeight, 'F');
                doc.text(header, margin + i * colWidth + 1, currentY - 1, { maxWidth: colWidth - 2 });
            });

            currentY += lineHeight;
            doc.setTextColor(0, 0, 0);
            doc.setFont(undefined, 'normal');

            // Data rows
            reportData.forEach((row, idx) => {
                if (currentY + lineHeight > pageHeight - 20) {
                    doc.addPage();
                    currentY = margin;

                    // Redraw header
                    doc.setFillColor(25, 118, 210);
                    doc.setTextColor(255, 255, 255);
                    doc.setFont(undefined, 'bold');
                    headers.forEach((header, i) => {
                        doc.rect(margin + i * colWidth, currentY - lineHeight + 0.5, colWidth, lineHeight, 'F');
                        doc.text(header, margin + i * colWidth + 1, currentY - 1, { maxWidth: colWidth - 2 });
                    });
                    currentY += lineHeight;
                    doc.setTextColor(0, 0, 0);
                    doc.setFont(undefined, 'normal');
                }

                // Alternating rows
                if (idx % 2 === 1) {
                    doc.setFillColor(245, 245, 245);
                    doc.rect(margin, currentY - lineHeight + 0.5, pageWidth - 2 * margin, lineHeight, 'F');
                }

                const rowData = [
                    row.batch_number,
                    row.sku,
                    row.item_name?.substring(0, 15),
                    new Date(row.mfg_date).toLocaleDateString(),
                    new Date(row.exp_date).toLocaleDateString(),
                    row.days_until_expiry,
                    row.quantity,
                    row.warehouse_name?.substring(0, 12),
                ];

                rowData.forEach((val, i) => {
                    doc.rect(margin + i * colWidth, currentY - lineHeight + 0.5, colWidth, lineHeight);
                    doc.text(String(val || '-'), margin + i * colWidth + 1, currentY - 1, { maxWidth: colWidth - 2 });
                });

                currentY += lineHeight;
            });

            // Page numbers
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

            doc.save(`expiry-report-${new Date().toISOString().split('T')[0]}.pdf`);
            toast.success('Report exported as PDF');
        } catch (error) {
            console.error('PDF export error:', error);
            toast.error('Failed to export PDF');
        }
    };

    const handlePrint = () => {
        window.print();
        toast.info('Opening print dialog...');
    };

    return (
        <Box>
            <PageHeader
                title="Batch Expiry Report"
                subtitle="Monitor batches expiring soon"
                icon={FilterList}
            />

            <Grid container spacing={3}>
                {/* Filters */}
                <Grid item xs={12}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                                <FormControl sx={{ minWidth: 150 }}>
                                    <InputLabel>Days Ahead</InputLabel>
                                    <Select
                                        value={filters.days}
                                        onChange={(e) => setFilters({ ...filters, days: e.target.value })}
                                        label="Days Ahead"
                                    >
                                        <MenuItem value={7}>Next 7 days</MenuItem>
                                        <MenuItem value={14}>Next 14 days</MenuItem>
                                        <MenuItem value={30}>Next 30 days</MenuItem>
                                        <MenuItem value={60}>Next 60 days</MenuItem>
                                        <MenuItem value={90}>Next 90 days</MenuItem>
                                    </Select>
                                </FormControl>

                                <FormControl sx={{ minWidth: 200 }}>
                                    <InputLabel>Warehouse (Optional)</InputLabel>
                                    <Select
                                        value={filters.warehouse_id}
                                        onChange={(e) => setFilters({ ...filters, warehouse_id: e.target.value })}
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

                                <Button
                                    variant="contained"
                                    onClick={generateReport}
                                    disabled={loading}
                                >
                                    {loading ? <CircularProgress size={24} /> : 'Generate Report'}
                                </Button>

                                <Button
                                    variant="outlined"
                                    startIcon={<Download />}
                                    onClick={exportPDF}
                                    disabled={reportData.length === 0}
                                >
                                    Export PDF
                                </Button>

                                <Button
                                    variant="outlined"
                                    startIcon={<Print />}
                                    onClick={handlePrint}
                                    disabled={reportData.length === 0}
                                >
                                    Print
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Report Dialog */}
                <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="lg" fullWidth>
                    <DialogTitle>
                        Batch Expiry Report - {reportData.length} batch(es) found
                    </DialogTitle>
                    <DialogContent>
                        {reportData.length === 0 ? (
                            <Alert severity="info">No expiring batches found within the specified period.</Alert>
                        ) : (
                            <TableContainer component={Paper} sx={{ mt: 2 }}>
                                <Table size="small">
                                    <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                                        <TableRow>
                                            <TableCell><strong>Batch #</strong></TableCell>
                                            <TableCell><strong>SKU</strong></TableCell>
                                            <TableCell><strong>Item Name</strong></TableCell>
                                            <TableCell><strong>Mfg Date</strong></TableCell>
                                            <TableCell><strong>Expiry Date</strong></TableCell>
                                            <TableCell align="center"><strong>Days Left</strong></TableCell>
                                            <TableCell align="right"><strong>Quantity</strong></TableCell>
                                            <TableCell><strong>Warehouse</strong></TableCell>
                                            <TableCell><strong>Status</strong></TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {reportData.map((row, idx) => (
                                            <TableRow key={idx} hover>
                                                <TableCell>{row.batch_number}</TableCell>
                                                <TableCell>{row.sku}</TableCell>
                                                <TableCell>{row.item_name}</TableCell>
                                                <TableCell>{new Date(row.mfg_date).toLocaleDateString()}</TableCell>
                                                <TableCell>{new Date(row.exp_date).toLocaleDateString()}</TableCell>
                                                <TableCell align="center">{row.days_until_expiry}</TableCell>
                                                <TableCell align="right">{row.quantity}</TableCell>
                                                <TableCell>{row.warehouse_name}</TableCell>
                                                <TableCell>
                                                    <Chip
                                                        label={row.status}
                                                        size="small"
                                                        sx={{
                                                            backgroundColor: getStatusColor(row.status),
                                                            color: 'white',
                                                        }}
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpenDialog(false)}>Close</Button>
                        <Button variant="contained" startIcon={<Download />} onClick={exportPDF}>
                            Export PDF
                        </Button>
                    </DialogActions>
                </Dialog>
            </Grid>
        </Box>
    );
};

export default ExpiryReportPage;
