import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/*" element={
                    <div style={{ padding: '50px', fontSize: '24px', background: '#4CAF50', color: 'white', textAlign: 'center', minHeight: '100vh' }}>
                        <h1>✅ DASHBOARD LOADING...</h1>
                        <p>If you see this after clicking login, authentication is working!</p>
                    </div>
                } />
            </Routes>
        </BrowserRouter>
    );
}

const rootElement = document.getElementById('app');
if (rootElement) {
    createRoot(rootElement).render(<App />);
}
