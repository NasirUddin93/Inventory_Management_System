import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Box,
    Card,
    CardContent,
    CircularProgress,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from '@mui/material';
import PageHeader from '../components/PageHeader';
import { masterService } from '../services/masterService';

export default function AuditLogsPage() {
    const { t } = useTranslation();
    const [loading, setLoading] = useState(false);
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        const loadLogs = async () => {
            try {
                setLoading(true);
                const data = await masterService.getAuditLogs();
                const list = Array.isArray(data) ? data : data?.data || [];
                setLogs(list);
            } catch (error) {
                console.error(error);
                setLogs([]);
            } finally {
                setLoading(false);
            }
        };

        loadLogs();
    }, []);

    return (
        <Box>
            <PageHeader title="Audit Logs" subtitle="System activity and audit trail" />

            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <TableContainer component={Paper}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Action</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>User</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Module</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                                            <CircularProgress size={40} />
                                        </TableCell>
                                    </TableRow>
                                ) : logs.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                                            No audit logs found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    logs.map((log, index) => (
                                        <TableRow key={log.id || index} hover>
                                            <TableCell>{log.action || log.event || '-'}</TableCell>
                                            <TableCell>{log.user_name || log.user || '-'}</TableCell>
                                            <TableCell>{log.module || log.entity || '-'}</TableCell>
                                            <TableCell>{log.created_at || '-'}</TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    {!loading && logs.length === 0 && (
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                            Note: Backend audit log endpoint currently returns a placeholder message.
                        </Typography>
                    )}
                </CardContent>
            </Card>
        </Box>
    );
}
