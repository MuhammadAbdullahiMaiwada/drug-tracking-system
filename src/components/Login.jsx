import { useState } from "react";
import Icon from "./Icons";

function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = () => {
        if (username === 'Musa Musa Yusuf' && password === 'mitujr') {
            onLogin({ username, role: 'Administrator' });
        } else {
            setError('Invalid username or password. Try what you know is the correct username / password please!');
        }
    };

    return (
        <div className="login-wrap">
            <div className="login-card">  
                <div className="login-logo">
                    <div className="login-logo-icon"><Icon name="pill" size={22} /></div>
                    <h1>PharmTrack <span>UNTH Drug Management System</span></h1>
                </div>
                <div className="login-title">Welcome back</div>
                <div className="login-sub">Sign in to access the pharmacy system</div>

                {error && <div className="login-error">{error}</div>}

                <div className="field">
                    <label>Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        placeholder="Enter username"
                        onKeyDown={e => e.key === 'Enter' && handleLogin()}
                    />
                </div>

                <div className="field">
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Enter password"
                        onKeyDown={e => e.key === 'Enter' && handleLogin()}
                    />
                </div>

                <button className="btn-primary" onClick={handleLogin}>Sign In</button>

                <div style={{ marginTop: 16, textAlign: 'center', color: 'var(--muted)', fontSize: 12 }}>
                    Password Hint:<strong style={{ color: 'var(--accent)' }}> GUESS BY YOUR SELF </strong> / <strong style={{ color: 'var(--accent)' }}> YEAH </strong>                </div>
            </div>
        </div>
    );
}

export default Login;