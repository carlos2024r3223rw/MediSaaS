import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogIn, Mail, Lock } from 'lucide-react';

export default function Login() {
  const { t } = useLanguage();
  const { loginWithGoogle, loginWithEmail, registerWithEmail, currentUser } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();

  if (currentUser) {
    return <Navigate to="/dashboard" />;
  }

  async function handleGoogleLogin() {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      setError(t('Error al iniciar sesión con Google. ') + error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      return setError(t('Por favor ingresa un correo y contraseña.'));
    }
    
    try {
      setError('');
      setLoading(true);
      if (isRegistering) {
        await registerWithEmail(email, password);
      } else {
        await loginWithEmail(email, password);
      }
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      if (error.code === 'auth/email-already-in-use') {
        setError(t('El correo ya está en uso. Intenta iniciar sesión.'));
      } else if (error.code === 'auth/weak-password') {
        setError(t('La contraseña debe tener al menos 6 caracteres.'));
      } else if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        setError(t('Correo o contraseña incorrectos.'));
      } else {
        setError(t('Ocurrió un error. ') + error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex-center" style={{ minHeight: '100vh', padding: '1.5rem' }}>
      <div className="glass-panel animate-fade-in" style={{ padding: '3rem', maxWidth: '400px', width: '100%', textAlign: 'center' }}>
        <LanguageSwitcher compact />
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--accent-primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', boxShadow: '0 4px 14px 0 rgba(59, 130, 246, 0.39)' }}>
            <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>M</span>
          </div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{t('Bienvenido a MediSaaS')}</h1>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{t('Gestiona tu consultorio médico de forma segura.')}</p>
        </div>

        {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)', color: 'var(--danger)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.875rem' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-secondary)', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <Mail size={18} style={{ color: 'var(--text-secondary)', marginRight: '0.75rem' }} />
            <input 
              type="email" 
              placeholder={t('Correo electrónico')} 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ background: 'transparent', border: 'none', outline: 'none', width: '100%', color: 'var(--text-primary)' }}
              required
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-secondary)', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <Lock size={18} style={{ color: 'var(--text-secondary)', marginRight: '0.75rem' }} />
            <input 
              type="password" 
              placeholder={t('Contraseña')} 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ background: 'transparent', border: 'none', outline: 'none', width: '100%', color: 'var(--text-primary)' }}
              required
            />
          </div>

          <button 
            type="submit"
            className="btn btn-primary" 
            disabled={loading}
            style={{ width: '100%', padding: '0.875rem', fontSize: '1rem', marginTop: '0.5rem', justifyContent: 'center' }}
          >
            {loading ? t('Procesando...') : (isRegistering ? t('Crear cuenta') : t('Iniciar sesión con Email'))}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.5rem 0', color: 'var(--text-secondary)' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
          <span style={{ fontSize: '0.875rem' }} >{t('o')}</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
        </div>

        <button 
          className="btn btn-secondary" 
          onClick={handleGoogleLogin} 
          disabled={loading}
          type="button"
          style={{ width: '100%', padding: '0.875rem', fontSize: '1rem', justifyContent: 'center', border: '1px solid var(--border-color)' }}
        >
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" style={{ width: '20px', marginRight: '8px' }} />
          {t('Continuar con Google')}
        </button>

        <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          {isRegistering ? t('¿Ya tienes una cuenta?') : t('¿No tienes una cuenta?')} {' '}
          <button 
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
            }}
            style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', fontWeight: 'bold', cursor: 'pointer', padding: 0 }}
          >
            {isRegistering ? t('Inicia sesión') : t('Regístrate')}
          </button>
        </p>
      </div>
    </div>
  );
}
