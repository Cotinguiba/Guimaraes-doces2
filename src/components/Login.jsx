import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogIn, ToggleLeft, ToggleRight, Sparkles } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Por favor, digite seu nome para continuar.');
      return;
    }
    setError('');
    const role = isAdminMode ? 'admin' : 'client';
    login(username, role);
  };

  return (
    <div className="login-screen">
      <div className="login-left">
        <div className="login-card">
          <div className="login-icon-header">
            <Sparkles className="login-sparkle" size={32} />
          </div>
          <h2 className="login-title">Bem-vindo</h2>
          <p className="login-subtitle">Identifique-se para acessar a Guimarães Doces</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Nome do Usuário
              </label>
              <input
                id="username"
                type="text"
                className="form-input"
                placeholder="Ex: Ana Silva"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
              />
              {error && <span className="login-error-msg">{error}</span>}
            </div>

            {/* Alternância Rápida de Perfil (Pergunta 1 - Opção B) */}
            <div className="toggle-container" onClick={() => setIsAdminMode(!isAdminMode)}>
              <span className="toggle-label">Entrar como Administrador</span>
              <button 
                type="button" 
                className="toggle-icon-btn"
                aria-label="Alternar modo administrador"
              >
                {isAdminMode ? (
                  <ToggleRight size={38} className="toggle-icon-active" />
                ) : (
                  <ToggleLeft size={38} className="toggle-icon-inactive" />
                )}
              </button>
            </div>

            <button type="submit" className="login-submit-btn">
              <LogIn size={18} />
              <span>Entrar na Loja</span>
            </button>
          </form>
        </div>
      </div>
      <div className="login-right">
        <div className="login-logo-3d-wrapper">
          <img 
            src="/logo_3d.png" 
            alt="Guimarães Doces Logotipo 3D" 
            className="login-logo-img-3d" 
            onError={(e) => handleImageError(e, '/logo_3d.svg')}
          />
        </div>
        <h3 className="login-right-brand">Guimarães Doces</h3>
        <p className="login-right-text">Qualidade, amor e doçura artesanal.</p>
      </div>

    </div>
  );
};

export default Login;
