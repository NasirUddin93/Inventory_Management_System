export default function LoginPage() {
    return (
        <div style={{ 
            padding: '50px', 
            fontSize: '24px', 
            background: '#667eea', 
            color: 'white', 
            textAlign: 'center', 
            minHeight: '100vh', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
        }}>
            <div style={{ 
                background: 'white', 
                color: 'black', 
                padding: '40px', 
                borderRadius: '8px', 
                maxWidth: '400px', 
                width: '100%',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
                <h1 style={{ margin: '0 0 20px 0', color: '#667eea' }}>Login</h1>
                <p style={{ margin: '10px 0', fontSize: '14px' }}>Demo Credentials:</p>
                <div style={{ background: '#f5f5f5', padding: '15px', borderRadius: '4px', margin: '20px 0', textAlign: 'left' }}>
                    <p style={{ margin: '5px 0', fontSize: '14px' }}><strong>Email:</strong> admin@example.com</p>
                    <p style={{ margin: '5px 0', fontSize: '14px' }}><strong>Password:</strong> password</p>
                </div>
                <button style={{ 
                    width: '100%', 
                    padding: '12px', 
                    fontSize: '16px', 
                    background: '#667eea', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px', 
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}>
                    Login
                </button>
            </div>
        </div>
    );
}
