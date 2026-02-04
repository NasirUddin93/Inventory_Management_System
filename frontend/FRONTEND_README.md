# Frontend Documentation - Inventory Management System

## 📋 Table of Contents
- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [Testing](#testing)
- [Performance Optimization](#performance-optimization)
- [Accessibility](#accessibility)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

The frontend of the Inventory Management System is a modern React application built with Material-UI (MUI), providing a comprehensive user interface for inventory, purchase order, sales order, and warehouse management operations.

### Key Features
- **Dashboard**: Real-time statistics and analytics
- **Purchase Order Management**: Create, edit, approve, and track purchase orders
- **Sales Order Management**: Manage customer orders and deliveries
- **Goods Receive Notes (GRN)**: Track incoming inventory
- **Delivery Management**: Manage outbound deliveries
- **Stock Management**: 
  - Stock Balance queries
  - Stock Transfers between warehouses
  - Stock Adjustments
- **Reports**: Generate and view business analytics
- **Multi-language Support**: English and Bangla
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

---

## 🛠️ Tech Stack

### Core Libraries
| Library | Version | Purpose |
|---------|---------|---------|
| React | 19.2.4 | UI library |
| React Router | 6.28.0 | Client-side routing |
| Vite | 7.0.7 | Build tool & dev server |
| Material-UI (MUI) | 6.2.0 | Component library |
| Tailwind CSS | 4.0.0 | Utility-first CSS |

### State Management & Forms
| Library | Version | Purpose |
|---------|---------|---------|
| Zustand | 5.0.11 | Lightweight state management |
| React Hook Form | 7.71.1 | Form state management |
| Yup | 1.7.1 | Schema validation |

### Data & Visualization
| Library | Version | Purpose |
|---------|---------|---------|
| Axios | 1.11.0 | HTTP client |
| Recharts | 3.7.0 | Data visualization |
| React-Window | 1.8.10 | Virtual scrolling |

### Internationalization
| Library | Version | Purpose |
|---------|---------|---------|
| i18next | 25.8.0 | Internationalization framework |
| react-i18next | 16.5.4 | React bindings for i18next |

### Utilities
| Library | Version | Purpose |
|---------|---------|---------|
| React-Toastify | 11.0.5 | Toast notifications |

### Testing
| Library | Version | Purpose |
|---------|---------|---------|
| Vitest | 4.0.18 | Unit test framework |
| @testing-library/react | 16.3.2 | React component testing |
| @testing-library/jest-dom | 6.9.1 | DOM matchers |
| jsdom | 28.0.0 | DOM implementation |

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app.jsx                      # Main app component with routing
│   ├── app.css                      # Global styles
│   ├── main.jsx                     # Entry point
│   ├── theme.js                     # MUI theme configuration
│   ├── i18n.js                      # i18next configuration
│   ├── bootstrap.js                 # App initialization
│   │
│   ├── components/                  # Reusable components
│   │   ├── PageHeader.jsx           # Page title & breadcrumbs
│   │   ├── StatCard.jsx             # KPI card component
│   │   ├── ProtectedRoute.jsx       # Route guard
│   │   ├── PurchaseOrderTableRow.jsx # Memoized table row (optimized)
│   │   ├── VirtualizedTable.jsx     # Virtual scrolling table
│   │   └── ...
│   │
│   ├── pages/                       # Page components (18 total)
│   │   ├── DashboardPage.jsx        # Main dashboard
│   │   ├── LoginPage.jsx            # Authentication
│   │   ├── PurchaseOrdersPage.jsx   # PO list & management
│   │   ├── PurchaseOrderFormPage.jsx # PO creation/editing
│   │   ├── SalesOrdersPage.jsx      # SO management
│   │   ├── GrnReceivePage.jsx       # Goods receive management
│   │   ├── DeliveryNotesPage.jsx    # Delivery management
│   │   ├── StockBalancePage.jsx     # Stock queries
│   │   ├── StockTransferPage.jsx    # Inter-warehouse transfers
│   │   ├── StockAdjustmentPage.jsx  # Stock adjustments
│   │   ├── ReportsPage.jsx          # Reports & analytics
│   │   ├── SettingsPage.jsx         # Application settings
│   │   ├── NotFoundPage.jsx         # 404 page
│   │   └── ...
│   │
│   ├── services/                    # API integration layer
│   │   ├── authService.js           # Authentication API
│   │   ├── dashboardService.js      # Dashboard data API
│   │   ├── purchaseService.js       # Purchase order API
│   │   ├── salesService.js          # Sales order API
│   │   ├── grnService.js            # GRN API
│   │   ├── deliveryService.js       # Delivery API
│   │   ├── stockService.js          # Stock management API
│   │   ├── masterService.js         # Master data API
│   │   └── ...
│   │
│   ├── stores/                      # Zustand state management
│   │   ├── useAuthStore.js          # Auth state (user, token)
│   │   └── useAppStore.js           # App state (language, company)
│   │
│   ├── validations/                 # Yup validation schemas
│   │   ├── purchaseValidation.js    # PO validation schema
│   │   ├── salesValidation.js       # SO validation schema
│   │   └── ...
│   │
│   ├── hooks/                       # Custom React hooks
│   │   └── ...
│   │
│   ├── layout/                      # Layout components
│   │   └── AppShell.jsx             # Main app layout with sidebar
│   │
│   ├── utils/                       # Utility functions
│   │   ├── tableOptimization.js     # Memoization utilities
│   │   └── ...
│   │
│   └── i18n/                        # Internationalization files
│       ├── en.json                  # English translations
│       └── bn.json                  # Bengali translations
│
├── tests/                           # Test files
│   ├── setup.js                     # Test configuration
│   ├── DashboardPage.test.jsx
│   ├── LoginPage.test.jsx
│   ├── StatCard.test.jsx
│   ├── PageHeader.test.jsx
│   ├── ProtectedRoute.test.jsx
│   └── ...
│
├── public/                          # Static assets
│   └── ...
│
├── package.json                     # Dependencies & scripts
├── vite.config.js                   # Vite configuration
├── vitest.config.js                 # Vitest configuration
├── index.html                       # HTML entry point
└── README.md                        # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm 9+ or yarn 3+

### Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API endpoint** (if needed)
   - Update `src/services/` files if API base URL differs from default

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173/
   ```

### Demo Credentials
- **Email**: admin@example.com
- **Password**: password

---

## 💻 Development

### Available Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm test` | Run all unit tests |
| `npm run test:ui` | Run tests with Vitest UI |
| `npm run test:coverage` | Generate coverage report |

### Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/my-feature
   ```

2. **Make changes** and test locally
   ```bash
   npm run dev
   ```

3. **Run tests**
   ```bash
   npm test
   ```

4. **Build and verify**
   ```bash
   npm run build
   ```

5. **Commit and push**
   ```bash
   git add .
   git commit -m "feat: add my feature"
   git push origin feature/my-feature
   ```

### Code Style Guidelines

#### Component Structure
```jsx
import React, { useState, useEffect } from 'react';
import { Box, Button } from '@mui/material';

/**
 * MyComponent - Description of what this component does
 * 
 * @component
 * @example
 * return <MyComponent title="Hello" onClick={() => {}} />
 */
function MyComponent({ title, onClick }) {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Side effects here
  }, []);

  const handleClick = () => {
    // Handler logic
    onClick();
  };

  return (
    <Box>
      <Button onClick={handleClick}>{title}</Button>
    </Box>
  );
}

export default MyComponent;
```

#### Form Validation with Yup
```jsx
import * as yup from 'yup';

export const myFormSchema = yup.object().shape({
  email: yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});
```

#### Using React Hook Form
```jsx
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { TextField } from '@mui/material';

function MyForm() {
  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(myFormSchema),
  });

  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Email"
            error={!!errors.email}
            helperText={errors.email?.message}
          />
        )}
      />
    </form>
  );
}
```

---

## 🧪 Testing

### Test Structure

```jsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import MyComponent from '../src/components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText(/my component/i)).toBeInTheDocument();
  });

  it('handles click events', async () => {
    const handleClick = vi.fn();
    render(<MyComponent onClick={handleClick} />);
    
    const button = screen.getByRole('button');
    await userEvent.click(button);
    
    expect(handleClick).toHaveBeenCalled();
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run specific test file
npm test DashboardPage.test.jsx

# Generate coverage report
npm run test:coverage

# Run with UI dashboard
npm run test:ui
```

### Test Coverage Goals
- **Components**: 80%+ coverage
- **Pages**: 70%+ coverage
- **Services**: 85%+ coverage
- **Utilities**: 90%+ coverage

### Mocking APIs
```jsx
vi.mock('../src/services/authService', () => ({
  default: {
    login: vi.fn().mockResolvedValue({ success: true }),
  }
}));
```

---

## ⚡ Performance Optimization

### 1. React.memo for Table Rows
```jsx
import { memo } from 'react';

const PurchaseOrderTableRow = memo(function PurchaseOrderTableRow({ order }) {
  return (
    <TableRow>
      <TableCell>{order.po_number}</TableCell>
      {/* ... */}
    </TableRow>
  );
});
```

### 2. Virtual Scrolling for Large Lists
```jsx
import VirtualizedTable from '../components/VirtualizedTable';

function MyPage() {
  const columns = [
    { id: 'name', label: 'Name' },
    { id: 'amount', label: 'Amount' },
  ];

  return (
    <VirtualizedTable
      columns={columns}
      rows={largeDataset}
      maxHeight={600}
    />
  );
}
```

### 3. useMemo for Expensive Calculations
```jsx
import { useMemo } from 'react';

function MyComponent({ items }) {
  const total = useMemo(() => {
    return items.reduce((sum, item) => sum + item.amount, 0);
  }, [items]);

  return <div>Total: {total}</div>;
}
```

### 4. useCallback for Event Handlers
```jsx
import { useCallback } from 'react';

function MyComponent({ onItemClick }) {
  const handleClick = useCallback((id) => {
    onItemClick(id);
  }, [onItemClick]);

  return <button onClick={() => handleClick(1)}>Click</button>;
}
```

### 5. Code Splitting with React.lazy
```jsx
import { Suspense, lazy } from 'react';

const DashboardPage = lazy(() => import('./pages/DashboardPage'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <DashboardPage />
    </Suspense>
  );
}
```

### 6. Image Optimization
- Use WebP format with PNG fallback
- Lazy load images below the fold
- Compress images before deployment

### Bundle Analysis
```bash
# Analyze bundle size
npm run build -- --analyze

# Check for large dependencies
npm ls
```

---

## ♿ Accessibility

### ARIA Labels
```jsx
<TextField
  inputProps={{
    'aria-label': 'Email address',
    'aria-required': true,
    'aria-invalid': !!errors.email,
  }}
/>

<Select
  aria-label="Select supplier"
  aria-required="true"
  aria-invalid={!!errors.supplier}
>
  {/* ... */}
</Select>
```

### Focus Management
```jsx
const emailInputRef = useRef();

useEffect(() => {
  // Auto-focus on mount
  emailInputRef.current?.focus();
}, []);

return <TextField ref={emailInputRef} />;
```

### Semantic HTML
```jsx
// Good ✅
<button aria-label="Delete item" onClick={() => {}}>
  <DeleteIcon />
</button>

// Avoid ❌
<div onClick={() => {}}>Delete</div>
```

### Keyboard Navigation
- All interactive elements should be keyboard accessible
- Use Tab key to navigate
- Use Enter to activate buttons
- Use Arrow keys for lists/menus

### Color Contrast
- Minimum WCAG AA standard (4.5:1 for text)
- Don't rely on color alone to convey information
- Use patterns, icons, or labels

### Screen Reader Testing
- Use tools like NVDA (Windows) or VoiceOver (Mac)
- Test with keyboard only (no mouse)
- Verify all text is read properly

---

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Build Output
- Location: `dist/` directory
- Contains optimized and minified assets
- Ready for deployment to any static host

### Deployment Options

#### 1. Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

#### 2. Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### 3. AWS S3 + CloudFront
```bash
aws s3 sync dist/ s3://your-bucket-name
```

#### 4. Traditional Web Server
Copy contents of `dist/` to your web server's public directory.

### Environment Variables
Create `.env.local` for development, `.env.production` for production:
```
VITE_API_URL=https://api.yourdomain.com
VITE_APP_NAME=IMS
VITE_DEBUG=false
```

### Performance Checklist
- [ ] Bundle size < 500KB (gzipped)
- [ ] Lighthouse score > 90
- [ ] Time to Interactive < 3s
- [ ] All tests passing
- [ ] No console errors/warnings
- [ ] Images optimized
- [ ] Minification enabled

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Port 5173 Already in Use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use a different port
npm run dev -- --port 5174
```

#### 2. Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 3. Vite HMR Not Working
```javascript
// vite.config.js
export default {
  server: {
    hmr: {
      host: 'localhost',
      port: 5173,
    }
  }
}
```

#### 4. CORS Errors
- Ensure backend is running and accessible
- Check API endpoint in service files
- Verify backend CORS configuration

#### 5. Build Fails
```bash
# Clear cache
rm -rf dist
npm run build -- --force
```

#### 6. Tests Not Running
```bash
# Ensure vitest is installed
npm install -D vitest

# Run with debug output
npm test -- --reporter=verbose
```

### Performance Issues

#### Slow Build Time
- Check for large dependencies: `npm ls`
- Use code splitting for large pages
- Enable incremental build: `npm run dev`

#### Memory Leaks
- Check for missing cleanup in useEffect
- Verify event listeners are removed
- Use React DevTools Profiler

#### Slow Rendering
- Use React.memo() for expensive components
- Implement virtual scrolling for large lists
- Use Suspense for code splitting

---

## 📚 Additional Resources

### Documentation
- [React Docs](https://react.dev)
- [Material-UI Docs](https://mui.com)
- [React Router Docs](https://reactrouter.com)
- [Vite Docs](https://vitejs.dev)
- [Vitest Docs](https://vitest.dev)

### Learning Resources
- [React Best Practices](https://react.dev/learn)
- [Accessibility Guide](https://www.w3.org/WAI/ARIA/apg/)
- [Web Performance](https://web.dev/performance/)

### Tools
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [React DevTools](https://react-devtools-tutorial.vercel.app/)
- [Network Tab for Performance Analysis](https://developer.chrome.com/docs/devtools/network/)

---

## 📝 Contributing

### Pull Request Process
1. Fork the repository
2. Create a feature branch
3. Write tests for new features
4. Update documentation
5. Ensure all tests pass
6. Submit pull request

### Code Review Guidelines
- At least one approval required
- All tests must pass
- No console errors/warnings
- Code follows project style guide

---

## 📄 License

This project is part of the Inventory Management System.

---

## 📞 Support

For issues, questions, or suggestions:
- Create a GitHub issue
- Contact the development team
- Check existing documentation

---

**Last Updated**: February 3, 2026  
**Version**: 1.0.0  
**Status**: ✅ Production Ready
