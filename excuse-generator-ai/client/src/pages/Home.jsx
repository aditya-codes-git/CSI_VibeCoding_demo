import React, { useState, useEffect } from 'react';
import { generateAndSaveExcuse, fetchHistory } from '../services/api';
import { supabase } from '../services/supabase';
import InputBox from '../components/InputBox';
import ModeToggle from '../components/ModeToggle';
import OutputCard from '../components/OutputCard';
import Loader from '../components/Loader';
import { Sparkles, LogOut } from 'lucide-react';

const Home = ({ session }) => {
  const [userInput, setUserInput] = useState('');
  const [mode, setMode] = useState('Professional');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);

  const userId = session?.user?.id;
  const userName = session?.user?.user_metadata?.full_name || session?.user?.email;

  // Load history on mount
  useEffect(() => {
    if (userId) {
      loadHistory();
    }
  }, [userId]);

  const loadHistory = async () => {
    const data = await fetchHistory(5, userId);
    setHistory(data);
  };

  const handleGenerate = async () => {
    if (!userInput.trim()) {
      setError('Please provide a situation first.');
      return;
    }
    
    setError(null);
    setLoading(true);
    setOutput(null);

    try {
      const generatedExcuse = await generateAndSaveExcuse(userInput, mode, userId);
      setOutput({ text: generatedExcuse, tone: mode });
      // Refresh history
      loadHistory();
    } catch (err) {
      setError(err.message || 'Something went wrong while generating the excuse.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (output) {
      navigator.clipboard.writeText(output.text);
      alert('Copied to clipboard!');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="app-container relative">
      <div style={{ position: 'absolute', top: 20, right: 20, display: 'flex', alignItems: 'center', gap: '15px' }}>
        {userName && <span style={{ color: 'var(--text-secondary)' }}>Welcome, {userName}</span>}
        <button className="btn-icon" onClick={handleLogout} title="Log out">
          <LogOut size={16} /> Sign out
        </button>
      </div>
      
      <header className="hero-section fade-in-up">
        <h1 className="title">Excuse Generator AI</h1>
        <p className="subtitle">
          Never be caught off guard again. Generate the perfect excuse for any situation using advanced AI.
        </p>
      </header>

      <main className="main-card glass-panel fade-in-up" style={{ animationDelay: '0.1s' }}>
        <InputBox value={userInput} onChange={setUserInput} />
        
        <ModeToggle activeMode={mode} onModeSelect={setMode} />

        {error && <div className="error-message" style={{ color: 'var(--danger)', fontSize: '0.9rem' }}>{error}</div>}

        <button 
          className="btn-primary" 
          onClick={handleGenerate} 
          disabled={loading || !userInput.trim()}
        >
          {loading ? <div className="spinner" style={{ width: '20px', height: '20px', margin: 0, borderWidth: '2px' }} /> : <Sparkles size={20} />}
          {loading ? 'Generating...' : 'Generate Excuse'}
        </button>
      </main>

      {loading && <Loader />}

      {!loading && output && (
        <OutputCard 
          excuse={output.text} 
          tone={output.tone} 
          onCopy={handleCopy} 
          onRegenerate={handleGenerate} 
        />
      )}

      {history.length > 0 && (
        <section className="history-section fade-in-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="history-title">Your Recent Excuses</h2>
          <div className="history-list">
            {history.map((record) => (
              <div key={record.id} className="history-item glass-panel">
                <p className="history-text">"{record.excuse_text}"</p>
                <div className="history-meta">
                  <span>For: {record.user_input}</span>
                  <span className="output-badge" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>{record.mode}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
