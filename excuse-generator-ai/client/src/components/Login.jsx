import React from 'react';
import { supabase } from '../services/supabase';

const Login = () => {
  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin
      }
    });
    if (error) {
      console.error('Error logging in:', error.message);
      alert('Failed to log in: ' + error.message);
    }
  };

  return (
    <div className="app-container" style={{ justifyContent: 'center', height: '100vh', marginTop: '-10vh' }}>
      <header className="hero-section fade-in-up">
        <h1 className="title">Excuse Generator AI</h1>
        <p className="subtitle" style={{ marginBottom: '30px' }}>
          Never be caught off guard again. Generate the perfect excuse for any situation using advanced AI.
        </p>
      </header>
      <div className="login-card glass-panel fade-in-up" style={{ animationDelay: '0.1s', padding: '40px', textAlign: 'center' }}>
        <h2 style={{marginTop: 0, marginBottom: '20px'}}>Sign In</h2>
        <p style={{color: 'var(--text-secondary)', marginBottom: '30px'}}>Please sign in using your Google account to access your history and generate unique excuses.</p>
        <button className="btn-primary" onClick={handleLogin}>
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
