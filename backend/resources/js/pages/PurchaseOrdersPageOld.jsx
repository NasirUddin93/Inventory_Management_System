import React from 'react';
import {
    Box,
    Card,
    CardContent,
    Chip,
    MenuItem,
    Select,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
    Button,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '../components/PageHeader';
import { usePermissions } from '../hooks/usePermissions';

const rows = [
    { id: 1, number: 'PO-1001', supplier: 'Supplier-A', date: '02-02-2026', status: 'Draft', amount: '৳25K' },
    { id: 2, number: 'PO-1002', supplier: 'Supplier-B', date: '01-02-2026', status: 'Approved', amount: '৳18K' },
    { id: 3, number: 'PO-1003', supplier: 'Supplier-A', date: '31-01-2026', status: 'Partial', amount: '৳32K' },
];

const statusColor = (status) => {
    if (status === 'Approved') return 'success';
    if (status === 'Partial') return 'warning';
    return 'default';
};

const PurchaseOrdersPage = () => {
    const { can } = usePermissions();

    return (
        <Box>
            <PageHeader
                title="Purchase Orders"
                breadcrumbs={['Purchase', 'Purchase Orders']}
                actions={
                    can('purchase.create')
                        ? [{ label: 'New PO', icon: <AddIcon />, onClick: () => {} }]
                        : []
                }
            />
            <Card elevation={0} sx={{ border: '1px solid #E2E8F0' }}>
                <CardContent>
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                        <Select size="small" defaultValue="All" sx={{ minWidth: 140 }}>
                            <MenuItem value="All">Status: All</MenuItem>
                            <MenuItem value="Draft">Draft</MenuItem>
                            <MenuItem value="Approved">Approved</MenuItem>
                        </Select>
                        <TextField size="small" label="Supplier" />
                        <TextField size="small" type="date" label="From" InputLabelProps={{ shrink: true }} />
                        <TextField size="small" type="date" label="To" InputLabelProps={{ shrink: true }} />
                        <TextField size="small" label="Search PO Number" sx={{ flexGrow: 1, minWidth: 220 }} />
                        <Button variant="outlined">Export</Button>
                    </Box>
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>PO Number</TableCell>
                                <TableCell>Supplier</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Amount</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rows.map((row) => (
                                <TableRow key={row.id} hover>
                                    <TableCell>{row.number}</TableCell>
                                    <TableCell>{row.supplier}</TableCell>
                                    <TableCell>{row.date}</TableCell>
                                    <TableCell>
                                        <Chip label={row.status} color={statusColor(row.status)} size="small" />
                                    </TableCell>
                                    <TableCell>{row.amount}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                        Showing 1-20 of 150
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
};

export default PurchaseOrdersPage;
