import { useEffect, useState } from 'react';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import Dashboard from './components/Dashboard.jsx';
import LoadingStatus from './components/LoadingStatus.jsx';
import { authApi } from './service/api.service.js';

const App = () => {
  const [showRegister, setShowRegister] = useState(false);
  const [signedIn, setSignedIn] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [sessionError, setSessionError] = useState('');

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      try {
        await authApi.session();
        if (active) setSignedIn(true);
      } catch (error) {
        if (!active) return;

        if (error.response?.status !== 401) {
          setSessionError('Could not check your session. Please try logging in again.');
        }
        setSignedIn(false);
      }
    }

    restoreSession();

    return () => { active = false; };
  }, []);

  function finishRegistration() {
    setRegistered(true);
    setShowRegister(false);
  }

  async function logout() {
    await authApi.logout();
    setSignedIn(false);
  }

  if (signedIn) {
    return <Dashboard onLogout={logout} />;
  }

  if (signedIn === null) {
    return <main className="auth-page"><LoadingStatus>Checking your session…</LoadingStatus></main>;
  }

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <header className="auth-brand">
          <div className="auth-brand-copy">
            <p className="auth-brand-name">Sweety</p>
            <p className="auth-brand-description">Blood glucose tracker</p>
          </div>
        </header>
        <section className="auth-card" aria-labelledby="auth-heading">
          {sessionError && <p className="dashboard-error" role="alert">{sessionError}</p>}
          {registered && !showRegister && <p role="status">Account created. You can now log in.</p>}
          {showRegister ? <Register onRegister={finishRegistration} /> : <Login onLogin={() => {
            setRegistered(false);
            setSessionError('');
            setSignedIn(true);
          }} />}
          <div className="form-switch">
            <span>{showRegister ? 'Already have an account?' : 'New to Sweety?'}</span>
            <button type="button" onClick={() => setShowRegister(!showRegister)}>
              {showRegister ? 'Log in' : 'Create an account'}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};

export default App;
