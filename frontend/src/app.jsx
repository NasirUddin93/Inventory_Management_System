import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { lightTheme, darkTheme } from './theme';
import './i18n';
import AppShell from './layout/AppShell';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
// Items
import ItemsPage from './pages/ItemsPage';
import ItemFormPage from './pages/ItemFormPage';
// Barcodes
import BarcodeLabelPage from './pages/BarcodeLabelPage';
// Categories
import CategoriesPage from './pages/CategoriesPage';
import CategoryFormPage from './pages/CategoryFormPage';
// Suppliers
import SuppliersPage from './pages/SuppliersPage';
import SupplierFormPage from './pages/SupplierFormPage';
// Customers
import CustomersPage from './pages/CustomersPage';
import CustomerFormPage from './pages/CustomerFormPage';
// Warehouses
import WarehousesPage from './pages/WarehousesPage';
import WarehouseFormPage from './pages/WarehouseFormPage';
// Purchase Orders
import PurchaseOrdersPage from './pages/PurchaseOrdersPage';
import PurchaseOrderFormPage from './pages/PurchaseOrderFormPage';
// Other pages
import GrnReceivePage from './pages/GrnReceivePage';
import GrnFormPage from './pages/GrnFormPage';
import SalesOrdersPage from './pages/SalesOrdersPage';
import SalesOrderFormPage from './pages/SalesOrderFormPage';
import DeliveryNotesPage from './pages/DeliveryNotesPage';
import DeliveryNoteFormPage from './pages/DeliveryNoteFormPage';
import StockBalancePage from './pages/StockBalancePage';
import StockTransferPage from './pages/StockTransferPage';
import StockTransferFormPage from './pages/StockTransferFormPage';
import StockAdjustmentPage from './pages/StockAdjustmentPage';
import StockAdjustmentFormPage from './pages/StockAdjustmentFormPage';
import UsersPage from './pages/UsersPage';
import UserFormPage from './pages/UserFormPage';
import AuditLogsPage from './pages/AuditLogsPage';
import LowStockAlertsPage from './pages/LowStockAlertsPage';
import ReportsPage from './pages/ReportsPage';
import ExpiryReportPage from './pages/ExpiryReportPage';
import SupplierPerformancePage from './pages/SupplierPerformancePage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';
import useThemeMode from './hooks/useThemeMode';

export const ThemeModeContext = React.createContext();

export default function App() {
    // Get theme mode from hook with localStorage persistence
    const { mode, theme: themeObject, toggleTheme } = useThemeMode();

    return (
        <ErrorBoundary>
            <ThemeModeContext.Provider value={{ mode, toggleTheme }}>
                <ThemeProvider theme={themeObject}>
                    <CssBaseline />
                    <BrowserRouter>
                    <Routes>
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <DashboardPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        {/* Items Management */}
                        <Route path="/items" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <ItemsPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        <Route path="/items/new" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <ItemFormPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        <Route path="/items/:id/edit" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <ItemFormPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        {/* Barcode Labels */}
                        <Route path="/barcode-labels" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <BarcodeLabelPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        {/* Categories Management */}
                        <Route path="/categories" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <CategoriesPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        <Route path="/categories/new" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <CategoryFormPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        <Route path="/categories/:id/edit" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <CategoryFormPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        {/* Suppliers Management */}
                        <Route path="/suppliers" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <SuppliersPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        <Route path="/suppliers/new" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <SupplierFormPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        <Route path="/suppliers/:id/edit" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <SupplierFormPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        {/* Customers Management */}
                        <Route path="/customers" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <CustomersPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        <Route path="/customers/new" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <CustomerFormPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        <Route path="/customers/:id/edit" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <CustomerFormPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        {/* Warehouses Management */}
                        <Route path="/warehouses" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <WarehousesPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        <Route path="/warehouses/new" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <WarehouseFormPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                        <Route path="/warehouses/:id/edit" element={
                            <ProtectedRoute>
                                <AppShell>
                                    <WarehouseFormPage />
                                </AppShell>
                            </ProtectedRoute>
                        } />
                            {/* Purchase Orders */}
                            <Route path="/purchase-orders" element={
                                <ProtectedRoute>
                                    <AppShell>
                                        <PurchaseOrdersPage />
                                    </AppShell>
                                </ProtectedRoute>
                            } />
                            <Route path="/purchase-orders/new" element={
                                <ProtectedRoute>
                                    <AppShell>
                                        <PurchaseOrderFormPage />
                                    </AppShell>
                                </ProtectedRoute>
                            } />
                            <Route path="/purchase-orders/:id/edit" element={
                                <ProtectedRoute>
                                    <AppShell>
                                        <PurchaseOrderFormPage />
                                    </AppShell>
                                </ProtectedRoute>
                            } />
                    <Route path="/goods-receive" element={
                        <ProtectedRoute>
                            <AppShell>
                                <GrnReceivePage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/goods-receive/new" element={
                        <ProtectedRoute>
                            <AppShell>
                                <GrnFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/goods-receive/:id/edit" element={
                        <ProtectedRoute>
                            <AppShell>
                                <GrnFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/sales-orders" element={
                        <ProtectedRoute>
                            <AppShell>
                                <SalesOrdersPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/sales-orders/new" element={
                        <ProtectedRoute>
                            <AppShell>
                                <SalesOrderFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/sales-orders/:id/edit" element={
                        <ProtectedRoute>
                            <AppShell>
                                <SalesOrderFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/delivery-notes" element={
                        <ProtectedRoute>
                            <AppShell>
                                <DeliveryNotesPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/delivery-notes/new" element={
                        <ProtectedRoute>
                            <AppShell>
                                <DeliveryNoteFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/delivery-notes/:id/edit" element={
                        <ProtectedRoute>
                            <AppShell>
                                <DeliveryNoteFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/stock-balance" element={
                        <ProtectedRoute>
                            <AppShell>
                                <StockBalancePage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/stock-transfers" element={
                        <ProtectedRoute>
                            <AppShell>
                                <StockTransferPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/stock-transfers/new" element={
                        <ProtectedRoute>
                            <AppShell>
                                <StockTransferFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/stock-transfers/:id/edit" element={
                        <ProtectedRoute>
                            <AppShell>
                                <StockTransferFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/stock-adjustments" element={
                        <ProtectedRoute>
                            <AppShell>
                                <StockAdjustmentPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/stock-adjustments/new" element={
                        <ProtectedRoute>
                            <AppShell>
                                <StockAdjustmentFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/stock-adjustments/:id/edit" element={
                        <ProtectedRoute>
                            <AppShell>
                                <StockAdjustmentFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/users" element={
                        <ProtectedRoute>
                            <AppShell>
                                <UsersPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/users/new" element={
                        <ProtectedRoute>
                            <AppShell>
                                <UserFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/users/:id/edit" element={
                        <ProtectedRoute>
                            <AppShell>
                                <UserFormPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/audit-logs" element={
                        <ProtectedRoute>
                            <AppShell>
                                <AuditLogsPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/low-stock" element={
                        <ProtectedRoute>
                            <AppShell>
                                <LowStockAlertsPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/reports" element={
                        <ProtectedRoute>
                            <AppShell>
                                <ReportsPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/expiry-report" element={
                        <ProtectedRoute>
                            <AppShell>
                                <ExpiryReportPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/supplier-performance" element={
                        <ProtectedRoute>
                            <AppShell>
                                <SupplierPerformancePage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="/settings" element={
                        <ProtectedRoute>
                            <AppShell>
                                <SettingsPage />
                            </AppShell>
                        </ProtectedRoute>
                    } />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop
                    closeOnClick
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                />
            </BrowserRouter>
            </ThemeProvider>
        </ThemeModeContext.Provider>
        </ErrorBoundary>
    );
}
