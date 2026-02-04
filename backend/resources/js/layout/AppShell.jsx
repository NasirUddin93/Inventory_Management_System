import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    AppBar,
    Box,
    Drawer,
    IconButton,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
    Select,
    MenuItem,
    FormControl,
    Divider,
    useMediaQuery,
    Menu,
} from '@mui/material';
import {
    Menu as MenuIcon,
    Dashboard as DashboardIcon,
    ShoppingCart as ShoppingCartIcon,
    ReceiptLong as ReceiptLongIcon,
    Inventory as InventoryIcon,
    SwapHoriz as SwapHorizIcon,
    Tune as TuneIcon,
    Assessment as AssessmentIcon,
    Settings as SettingsIcon,
    Language as LanguageIcon,
    Logout as LogoutIcon,
    AccountCircle as AccountCircleIcon,
} from '@mui/icons-material';
import { useAppStore } from '../stores/useAppStore';
import { useAuthStore } from '../stores/useAuthStore';
import { authService } from '../services/authService';

const drawerWidth = 260;

function AppShell({ children }) {
    const { t, i18n } = useTranslation();
    const location = useLocation();
    const navigate = useNavigate();
    const isMobile = useMediaQuery('(max-width:900px)');
    const [mobileOpen, setMobileOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    
    const { language, setLanguage, currentCompany } = useAppStore();
    const { user, clearAuth } = useAuthStore();

    const navItems = [
        { label: t('nav.dashboard'), to: '/', icon: DashboardIcon },
        { label: t('nav.purchaseOrders'), to: '/purchase-orders', icon: ShoppingCartIcon },
        { label: t('nav.goodsReceive'), to: '/goods-receive', icon: ReceiptLongIcon },
        { label: t('nav.salesOrders'), to: '/sales-orders', icon: ReceiptLongIcon },
        { label: t('nav.deliveryNotes'), to: '/delivery-notes', icon: ReceiptLongIcon },
        { label: t('nav.stockBalance'), to: '/stock-balance', icon: InventoryIcon },
        { label: t('nav.stockTransfers'), to: '/stock-transfers', icon: SwapHorizIcon },
        { label: t('nav.stockAdjustments'), to: '/stock-adjustments', icon: TuneIcon },
        { label: t('nav.reports'), to: '/reports', icon: AssessmentIcon },
        { label: t('nav.settings'), to: '/settings', icon: SettingsIcon },
    ];

    const handleLanguageChange = (lang) => {
        setLanguage(lang);
        i18n.changeLanguage(lang);
    };

    const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
    const handleMenuClose = () => setAnchorEl(null);

    const handleLogout = async () => {
        handleMenuClose();
        await authService.logout();
        clearAuth();
        navigate('/login');
    };

    const drawer = (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ px: 3, py: 2 }}>
                <Typography variant="h3">IMS</Typography>
                <Typography variant="caption" color="text.secondary">
                    Inventory Management
                </Typography>
            </Box>
            <Divider />
            <List sx={{ px: 1, pt: 1 }}>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.to;
                    const Icon = item.icon;
                    return (
                        <ListItemButton
                            key={item.to}
                            component={NavLink}
                            to={item.to}
                            sx={{
                                borderRadius: 2,
                                mb: 0.5,
                                bgcolor: isActive ? 'primary.light' : 'transparent',
                                color: isActive ? 'primary.dark' : 'text.primary',
                                '&:hover': {
                                    bgcolor: isActive ? 'primary.light' : 'action.hover',
                                },
                            }}
                        >
                            <ListItemIcon sx={{ color: 'inherit' }}>
                                <Icon />
                            </ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    );
                })}
            </List>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <AppBar
                position="fixed"
                color="inherit"
                elevation={0}
                sx={{
                    borderBottom: '1px solid #E2E8F0',
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                }}
            >
                <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        {isMobile && (
                            <IconButton onClick={() => setMobileOpen(!mobileOpen)}>
                                <MenuIcon />
                            </IconButton>
                        )}
                        <Typography variant="h6">Inventory Management System</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <FormControl size="small">
                            <Select
                                value={currentCompany || 'Company A'}
                                sx={{ minWidth: 140 }}
                            >
                                <MenuItem value="Company A">Company A</MenuItem>
                                <MenuItem value="Company B">Company B</MenuItem>
                            </Select>
                        </FormControl>
                        <FormControl size="small">
                            <Select
                                value={language}
                                onChange={(e) => handleLanguageChange(e.target.value)}
                                startAdornment={<LanguageIcon sx={{ mr: 1 }} />}
                                sx={{ minWidth: 90 }}
                            >
                                <MenuItem value="en">EN</MenuItem>
                                <MenuItem value="bn">BN</MenuItem>
                            </Select>
                        </FormControl>
                        {user && (
                            <>
                                <IconButton onClick={handleMenuOpen} size="small">
                                    <AccountCircleIcon />
                                </IconButton>
                                <Menu
                                    anchorEl={anchorEl}
                                    open={Boolean(anchorEl)}
                                    onClose={handleMenuClose}
                                >
                                    <MenuItem disabled>
                                        <Typography variant="body2">
                                            {user.name}
                                        </Typography>
                                    </MenuItem>
                                    <Divider />
                                    <MenuItem onClick={handleLogout}>
                                        <LogoutIcon sx={{ mr: 1 }} fontSize="small" />
                                        Logout
                                    </MenuItem>
                                </Menu>
                            </>
                        )}
                    </Box>
                </Toolbar>
            </AppBar>

            <Drawer
                variant={isMobile ? 'temporary' : 'permanent'}
                open={isMobile ? mobileOpen : true}
                onClose={() => setMobileOpen(false)}
                ModalProps={{ keepMounted: true }}
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                    },
                }}
            >
                {drawer}
            </Drawer>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    mt: 8,
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                }}
            >
                {children}
            </Box>
        </Box>
    );
}

export default AppShell;
