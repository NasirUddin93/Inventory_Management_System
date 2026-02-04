import * as React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import InventoryIcon from '@mui/icons-material/Inventory';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import TuneIcon from '@mui/icons-material/Tune';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SettingsIcon from '@mui/icons-material/Settings';
import LanguageIcon from '@mui/icons-material/Language';

const drawerWidth = 260;

export default function AppShell(props) {
    const {children} = props;
    const isMobile = useMediaQuery('(max-width:900px)');
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [language, setLanguage] = React.useState('EN');
    const navItems = [{label:'Dashboard',to:'/',IconComponent:DashboardIcon},{label:'Purchase Orders',to:'/purchase-orders',IconComponent:ShoppingCartIcon},{label:'GRN Receive',to:'/goods-receive',IconComponent:ReceiptLongIcon},{label:'Sales Orders',to:'/sales-orders',IconComponent:ReceiptLongIcon},{label:'Delivery Notes',to:'/delivery-notes',IconComponent:ReceiptLongIcon},{label:'Stock Balance',to:'/stock-balance',IconComponent:InventoryIcon},{label:'Stock Transfers',to:'/stock-transfers',IconComponent:SwapHorizIcon},{label:'Stock Adjustments',to:'/stock-adjustments',IconComponent:TuneIcon},{label:'Reports',to:'/reports',IconComponent:AssessmentIcon},{label:'Settings',to:'/settings',IconComponent:SettingsIcon}];
    return React.createElement(Box,{sx:{display:'flex',minHeight:'100vh',bgcolor:'background.default'}},React.createElement(AppBar,{position:'fixed',color:'inherit',elevation:0,sx:{borderBottom:'1px solid #E2E8F0',zIndex:(t)=>t.zIndex.drawer+1}},React.createElement(Toolbar,{sx:{display:'flex',justifyContent:'space-between'}},React.createElement(Box,{sx:{display:'flex',alignItems:'center',gap:2}},isMobile&&React.createElement(IconButton,{onClick:()=>setMobileOpen(!mobileOpen)},React.createElement(MenuIcon)),React.createElement(Typography,{variant:'h6'},'Inventory Management System')),React.createElement(Box,{sx:{display:'flex',alignItems:'center',gap:2}},React.createElement(FormControl,{size:'small'},React.createElement(Select,{value:'Company A',sx:{minWidth:140}},React.createElement(MenuItem,{value:'Company A'},'Company A'),React.createElement(MenuItem,{value:'Company B'},'Company B'))),React.createElement(Tooltip,{title:'Language'},React.createElement(FormControl,{size:'small'},React.createElement(Select,{value:language,onChange:(e)=>setLanguage(e.target.value),startAdornment:React.createElement(LanguageIcon,{sx:{mr:1}}),sx:{minWidth:90}},React.createElement(MenuItem,{value:'EN'},'EN'),React.createElement(MenuItem,{value:'BN'},'BN'))))))),React.createElement(Drawer,{variant:isMobile?'temporary':'permanent',open:isMobile?mobileOpen:true,onClose:()=>setMobileOpen(false),ModalProps:{keepMounted:true},sx:{width:drawerWidth,flexShrink:0,'& .MuiDrawer-paper':{width:drawerWidth,boxSizing:'border-box'}}},React.createElement(Box,{sx:{height:'100%',display:'flex',flexDirection:'column'}},React.createElement(Box,{sx:{px:3,py:2}},React.createElement(Typography,{variant:'h3'},'IMS'),React.createElement(Typography,{variant:'caption',color:'text.secondary'},'Inventory Management')),React.createElement(Divider),React.createElement(List,{sx:{px:1,pt:1}},navItems.map((item)=>{const isActive=location.pathname===item.to;const Icon=item.IconComponent;return React.createElement(ListItemButton,{key:item.to,component:NavLink,to:item.to,sx:{borderRadius:2,mb:0.5,bgcolor:isActive?'primary.light':'transparent',color:isActive?'primary.dark':'text.primary'}},React.createElement(ListItemIcon,{sx:{color:'inherit'}},React.createElement(Icon)),React.createElement(ListItemText,{primary:item.label}))})))),React.createElement(Box,{component:'main',sx:{flexGrow:1,p:3,mt:8}},children));
}
