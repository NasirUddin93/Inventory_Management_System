import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            // Navigation
            'nav.dashboard': 'Dashboard',
            'nav.purchaseOrders': 'Purchase Orders',
            'nav.goodsReceive': 'Goods Receive',
            'nav.salesOrders': 'Sales Orders',
            'nav.deliveryNotes': 'Delivery Notes',
            'nav.stockBalance': 'Stock Balance',
            'nav.stockTransfers': 'Stock Transfers',
            'nav.stockAdjustments': 'Stock Adjustments',
            'nav.reports': 'Reports',
            'nav.settings': 'Settings',

            // Common
            'common.save': 'Save',
            'common.cancel': 'Cancel',
            'common.delete': 'Delete',
            'common.edit': 'Edit',
            'common.view': 'View',
            'common.search': 'Search',
            'common.filter': 'Filter',
            'common.export': 'Export',
            'common.print': 'Print',
            'common.new': 'New',
            'common.actions': 'Actions',
            'common.status': 'Status',
            'common.date': 'Date',
            'common.total': 'Total',
            'common.quantity': 'Quantity',
            'common.price': 'Price',
            'common.amount': 'Amount',

            // Dashboard
            'dashboard.title': 'Dashboard',
            'dashboard.totalItems': 'Total Items',
            'dashboard.pendingOrders': 'Pending Orders',
            'dashboard.lowStock': 'Low Stock',
            'dashboard.stockValue': 'Stock Value',
            'dashboard.recentTransactions': 'Recent Transactions',
            'dashboard.warehouseStock': 'Warehouse Stock Distribution',
            'dashboard.lowStockAlerts': 'Low Stock Alerts',
        }
    },
    bn: {
        translation: {
            // Navigation
            'nav.dashboard': 'ড্যাশবোর্ড',
            'nav.purchaseOrders': 'ক্রয় আদেশ',
            'nav.goodsReceive': 'পণ্য গ্রহণ',
            'nav.salesOrders': 'বিক্রয় আদেশ',
            'nav.deliveryNotes': 'ডেলিভারি নোট',
            'nav.stockBalance': 'স্টক ব্যালেন্স',
            'nav.stockTransfers': 'স্টক স্থানান্তর',
            'nav.stockAdjustments': 'স্টক সমন্বয়',
            'nav.reports': 'রিপোর্ট',
            'nav.settings': 'সেটিংস',

            // Common
            'common.save': 'সংরক্ষণ',
            'common.cancel': 'বাতিল',
            'common.delete': 'মুছুন',
            'common.edit': 'সম্পাদনা',
            'common.view': 'দেখুন',
            'common.search': 'খুঁজুন',
            'common.filter': 'ফিল্টার',
            'common.export': 'এক্সপোর্ট',
            'common.print': 'প্রিন্ট',
            'common.new': 'নতুন',
            'common.actions': 'অ্যাকশন',
            'common.status': 'অবস্থা',
            'common.date': 'তারিখ',
            'common.total': 'মোট',
            'common.quantity': 'পরিমাণ',
            'common.price': 'মূল্য',
            'common.amount': 'টাকা',

            // Dashboard
            'dashboard.title': 'ড্যাশবোর্ড',
            'dashboard.totalItems': 'মোট পণ্য',
            'dashboard.pendingOrders': 'মুলতুবি আদেশ',
            'dashboard.lowStock': 'কম স্টক',
            'dashboard.stockValue': 'স্টক মূল্য',
            'dashboard.recentTransactions': 'সাম্প্রতিক লেনদেন',
            'dashboard.warehouseStock': 'গুদাম স্টক বিতরণ',
            'dashboard.lowStockAlerts': 'কম স্টক সতর্কতা',
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'en',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
