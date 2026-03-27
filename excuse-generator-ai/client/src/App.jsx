import React, { useState, useEffect } from 'react';
import { supabase } from './services/supabase';
import Home from './pages/Home';
import Login from './components/Login';
import './styles.css';

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return <div className="app-container" style={{justifyContent: 'center', height: '100vh'}}><div className="spinner"></div></div>;
  }

  return (
    <>
      {!session ? <Login /> : <Home session={session} />}
    </>
  );
}

export default App;
