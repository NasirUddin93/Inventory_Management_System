import React, { useState, useEffect } from 'react';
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
    Alert,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Paper,
    Rating,
    Chip,
} from '@mui/material';
import { Download, Print, FilterList, TrendingUp } from '@mui/icons-material';
import { toast } from 'react-toastify';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';
import PageHeader from '../components/PageHeader';
import { reportService } from '../services/reportService';

const SupplierPerformancePage = () => {
    const [loading, setLoading] = useState(false);
    const [reportData, setReportData] = useState([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [months, setMonths] = useState(3);

    const generateReport = async () => {
        try {
            setLoading(true);
            const data = await reportService.getSupplierPerformance({ months });
            setReportData(Array.isArray(data) ? data : data?.data || []);
            setOpenDialog(true);
            toast.success('Supplier performance report generated successfully');
        } catch (error) {
            toast.error('Failed to generate supplier performance report');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const getRatingFromCompletion = (rate) => {
        if (!rate) return 0;
        return Math.round((parseFloat(rate) / 100) * 5);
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
            doc.text('Supplier Performance Report', 14, 20);

            // Add generation date
            doc.setFontSize(10);
            doc.setTextColor(100);
            doc.text(`Generated: ${new Date().toLocaleString('en-GB')} | Period: Last ${months} months`, 14, 28);

            // Prepare table
            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();
            const margin = 14;
            const colWidth = (pageWidth - 2 * margin) / 7;
            let currentY = 35;
            const lineHeight = 5;

            // Header
            doc.setFillColor(25, 118, 210);
            doc.setTextColor(255, 255, 255);
            doc.setFont(undefined, 'bold');
            doc.setFontSize(8);

            const headers = ['Supplier', 'Orders', 'Items', 'Amount', 'Avg Days', 'Completed', 'Completion %'];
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
                    row.supplier_name?.substring(0, 20),
                    row.total_orders || 0,
                    row.unique_items || 0,
                    `$${parseFloat(row.total_amount || 0).toFixed(2)}`,
                    Math.round(row.avg_days_to_delivery || 0),
                    row.completed_orders || 0,
                    `${row.completion_rate || 0}%`,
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

            doc.save(`supplier-performance-${new Date().toISOString().split('T')[0]}.pdf`);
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
                title="Supplier Performance Analytics"
                subtitle="Evaluate supplier performance metrics"
                icon={TrendingUp}
            />

            <Grid container spacing={3}>
                {/* Filters */}
                <Grid item xs={12}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                                <FormControl sx={{ minWidth: 150 }}>
                                    <InputLabel>Period</InputLabel>
                                    <Select
                                        value={months}
                                        onChange={(e) => setMonths(e.target.value)}
                                        label="Period"
                                    >
                                        <MenuItem value={1}>Last Month</MenuItem>
                                        <MenuItem value={3}>Last 3 Months</MenuItem>
                                        <MenuItem value={6}>Last 6 Months</MenuItem>
                                        <MenuItem value={12}>Last Year</MenuItem>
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
                        Supplier Performance Report - {reportData.length} supplier(s) found
                    </DialogTitle>
                    <DialogContent>
                        {reportData.length === 0 ? (
                            <Alert severity="info">No supplier data available for the selected period.</Alert>
                        ) : (
                            <TableContainer component={Paper} sx={{ mt: 2 }}>
                                <Table size="small">
                                    <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                                        <TableRow>
                                            <TableCell><strong>Supplier</strong></TableCell>
                                            <TableCell><strong>Contact</strong></TableCell>
                                            <TableCell align="center"><strong>Total Orders</strong></TableCell>
                                            <TableCell align="center"><strong>Unique Items</strong></TableCell>
                                            <TableCell align="right"><strong>Total Amount</strong></TableCell>
                                            <TableCell align="center"><strong>Avg Days</strong></TableCell>
                                            <TableCell align="center"><strong>Completed</strong></TableCell>
                                            <TableCell align="center"><strong>Completion %</strong></TableCell>
                                            <TableCell align="center"><strong>Rating</strong></TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {reportData.map((row, idx) => (
                                            <TableRow key={idx} hover>
                                                <TableCell><strong>{row.supplier_name}</strong></TableCell>
                                                <TableCell>
                                                    {row.contact_person && <div>{row.contact_person}</div>}
                                                    {row.phone && <div style={{ fontSize: '0.85em', color: '#666' }}>{row.phone}</div>}
                                                </TableCell>
                                                <TableCell align="center">
                                                    <Chip label={row.total_orders || 0} size="small" />
                                                </TableCell>
                                                <TableCell align="center">
                                                    <Chip label={row.unique_items || 0} size="small" />
                                                </TableCell>
                                                <TableCell align="right">
                                                    <strong>${parseFloat(row.total_amount || 0).toFixed(2)}</strong>
                                                </TableCell>
                                                <TableCell align="center">
                                                    {Math.round(row.avg_days_to_delivery || 0)} days
                                                </TableCell>
                                                <TableCell align="center">
                                                    {row.completed_orders || 0}
                                                </TableCell>
                                                <TableCell align="center">
                                                    <Chip
                                                        label={`${row.completion_rate || 0}%`}
                                                        size="small"
                                                        color={parseFloat(row.completion_rate || 0) >= 80 ? 'success' : parseFloat(row.completion_rate || 0) >= 60 ? 'warning' : 'error'}
                                                        variant="outlined"
                                                    />
                                                </TableCell>
                                                <TableCell align="center">
                                                    <Rating
                                                        value={getRatingFromCompletion(row.completion_rate)}
                                                        readOnly
                                                        size="small"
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

export default SupplierPerformancePage;
