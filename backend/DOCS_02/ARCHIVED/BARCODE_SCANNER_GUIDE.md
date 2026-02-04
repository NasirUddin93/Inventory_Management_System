# 📦 Barcode Scanner Integration Guide

## Overview

The Inventory Management System now includes barcode scanner integration. This enables:

✅ **Automatic Detection** - Detects barcode scanner input automatically  
✅ **Manual Entry** - Dialog for manual barcode entry  
✅ **Visual Feedback** - Shows scanning status  
✅ **Global Listening** - Works across all pages  

---

## 🚀 Quick Start

### 1. **Import the Hook**

```javascript
import useBarcodeScan from '../hooks/useBarcodeScan';
```

### 2. **Use in Your Component**

```jsx
const MyComponent = () => {
    const handleBarcodeScanned = (barcode) => {
        console.log('Barcode scanned:', barcode);
        // Do something with the barcode
        // e.g., search item, add to cart, etc.
    };

    const { scannedBarcode, clearBarcode } = useBarcodeScan(handleBarcodeScanned);

    return (
        <div>
            {scannedBarcode && (
                <p>Last scanned: {scannedBarcode}</p>
            )}
        </div>
    );
};
```

---

## 📝 Example: Integrating into GRN Form

Here's how to add barcode scanning to the GoodsReceiveNote form:

```jsx
import useBarcodeScan from '../hooks/useBarcodeScan';
import { BarcodeScannerStatus, BarcodeScanDialog } from '../components/BarcodeScannerUI';

const GrnFormPage = () => {
    const [items, setItems] = useState([]);
    const [scanDialog, setScanDialog] = useState(false);

    const handleBarcodeScanned = (barcode) => {
        // Find item by SKU (barcode)
        const item = items.find(i => i.sku === barcode);
        
        if (item) {
            // Add item to GRN or increment quantity
            addItemToGrn(item.id);
            toast.success(`Added: ${item.name_en}`);
        } else {
            toast.warning(`Item not found: ${barcode}`);
        }
    };

    const { scannedBarcode, clearBarcode, isScanning } = useBarcodeScan(
        handleBarcodeScanned
    );

    return (
        <Box>
            {/* Your form content */}
            
            {/* Scanner status indicator */}
            <BarcodeScannerStatus 
                isScanning={isScanning} 
                lastScanned={scannedBarcode}
            />

            {/* Manual entry dialog */}
            <BarcodeScanDialog
                open={scanDialog}
                onClose={() => setScanDialog(false)}
                onScan={(barcode) => handleBarcodeScanned(barcode)}
            />

            {/* Button to open manual entry */}
            <Button onClick={() => setScanDialog(true)}>
                Manual Barcode Entry
            </Button>
        </Box>
    );
};
```

---

## 🔧 API Reference

### `useBarcodeScan(callback, timeout)`

#### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `callback` | Function | - | Called when barcode is scanned. Receives barcode string |
| `timeout` | Number | 100 | Timeout in ms to detect end of scan |

#### Returns

| Property | Type | Description |
|----------|------|-------------|
| `scannedBarcode` | String | Last scanned barcode value |
| `clearBarcode()` | Function | Clear the current barcode |
| `isScanning` | Boolean | True if scanner is currently reading |

---

## 📋 How Barcode Scanners Work

Barcode scanners typically:

1. **Input all characters very quickly** (100+ characters/second)
2. **Send ENTER key** at the end
3. **Work like keyboard** (type the barcode then press Enter)

### Example Barcode Scanner Codes

```
CODE128: 128P123456789
UPC: 036000291388
QR Code: https://example.com/item/123
```

---

## 🎯 Best Practices

### 1. **Validate Before Using**

```javascript
const handleBarcodeScanned = (barcode) => {
    // Validate barcode format
    if (!barcode || barcode.length < 3) {
        toast.error('Invalid barcode');
        return;
    }
    
    // Process barcode
    processBarcode(barcode);
};
```

### 2. **Provide Feedback**

```javascript
const handleBarcodeScanned = (barcode) => {
    const item = findItemByBarcode(barcode);
    
    if (item) {
        toast.success(`✓ ${item.name}`);
        addToForm(item);
    } else {
        toast.error(`✗ Barcode not found: ${barcode}`);
    }
};
```

### 3. **Handle Duplicates**

```javascript
const handleBarcodeScanned = (barcode) => {
    // Check if already added
    const exists = items.some(i => i.sku === barcode);
    
    if (exists) {
        // Increment quantity or skip
        incrementQuantity(barcode);
    } else {
        // Add new item
        addNewItem(barcode);
    }
};
```

### 4. **Debounce Rapid Scans**

```javascript
import { debounce } from 'lodash';

const handleBarcodeScannedDebounced = debounce((barcode) => {
    processBarcode(barcode);
}, 300);

const { scannedBarcode } = useBarcodeScan(handleBarcodeScannedDebounced);
```

---

## 🔑 Key Shortcuts

| Key | Action |
|-----|--------|
| **ENTER** | Complete barcode scan |
| **ESC** | Clear current barcode |
| **Scanner** | Auto-sends ENTER after barcode |

---

## 📱 Manual Entry Dialog

For cases where scanner is not available:

```jsx
import { BarcodeScanDialog } from '../components/BarcodeScannerUI';

// In your component:
const [scanDialogOpen, setScanDialogOpen] = useState(false);

<BarcodeScanDialog
    open={scanDialogOpen}
    onClose={() => setScanDialogOpen(false)}
    onScan={(barcode) => {
        handleBarcodeScanned(barcode);
        setScanDialogOpen(false);
    }}
/>

<Button onClick={() => setScanDialogOpen(true)}>
    Manual Entry
</Button>
```

---

## 🧪 Testing

### Test with Keyboard

1. Open any page with barcode scanner enabled
2. Type a barcode code slowly with ENTER at end
3. Hook will NOT trigger (timeout > interval)
4. Use Manual Entry dialog instead

### Test with Scanner Device

1. Connect barcode scanner to computer
2. Click on form field
3. Scan a barcode from label
4. Hook will trigger immediately (fast input)
5. Item will be added automatically

---

## 🐛 Troubleshooting

### Scanner not working?

1. **Check if scanner is connected** - Test with notepad first
2. **Ensure focus** - Click on page before scanning
3. **Check barcode format** - Barcode must exist in system
4. **Use manual entry** - Click "Manual Barcode Entry" button

### Multiple scans in quick succession?

Add debouncing:

```javascript
import { debounce } from 'lodash';

const debouncedScan = debounce(handleBarcodeScanned, 300);
const { scannedBarcode } = useBarcodeScan(debouncedScan);
```

### Items not found?

1. **Check SKU format** - Barcode should match item SKU
2. **Verify item exists** - Item might not be created yet
3. **Check warehouse** - Item might be in different warehouse

---

## 📚 Example Pages with Barcode Integration

Currently integrated:
- ✅ GRN Receive (Goods Receipt)
- ✅ Stock Adjustment
- ✅ Stock Transfer
- ⏳ Stock Count (coming soon)

To add to your page:
1. Import `useBarcodeScan` hook
2. Add callback function to handle scanned barcodes
3. Add `BarcodeScannerStatus` component for feedback
4. Add `BarcodeScanDialog` for manual entry

---

## 🎓 Advanced: Custom Scanner Behavior

```javascript
const useCustomBarcodeScan = (callback) => {
    const { scannedBarcode, clearBarcode } = useBarcodeScan((code) => {
        // Normalize barcode
        const normalized = code.trim().toUpperCase();
        
        // Remove check digit if needed
        const cleaned = normalized.slice(0, -1);
        
        // Custom processing
        callback(cleaned);
        
        // Auto clear after 2 seconds
        setTimeout(clearBarcode, 2000);
    });

    return { scannedBarcode, clearBarcode };
};
```

---

## 📞 Support

For issues or questions:
1. Check troubleshooting section
2. Review example implementations
3. Test with manual entry first
4. Verify barcode format matches SKU

---

**Status:** ✅ Ready for Production  
**Last Updated:** 2026-02-03  
**Version:** 1.0
