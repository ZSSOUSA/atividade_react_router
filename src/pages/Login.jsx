import { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Checkbox } from 'primereact/checkbox';
import '../styles/Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email inválido';
    }

    if (!password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (password.length < 6) {
      newErrors.password = 'Senha deve ter no mínimo 6 caracteres';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    // Simular envio do formulário
    setTimeout(() => {
      console.log('Login realizado com sucesso!', {
        email,
        password,
        rememberMe,
      });
      alert('Login realizado com sucesso!');
      setLoading(false);
      setEmail('');
      setPassword('');
      setRememberMe(false);
    }, 1500);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Bem-vindo</h1>
        <p>Faça login para continuar</p>

        <form onSubmit={handleSubmit}>
          {/* Campo Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <InputText
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors({ ...errors, email: '' });
                }
              }}
              placeholder="seu@email.com"
              className={`w-full ${errors.email ? 'p-invalid' : ''}`}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '6px',
                border: errors.email ? '2px solid #e74c3c' : '2px solid #ddd',
                fontSize: '14px',
                transition: 'border-color 0.3s ease',
              }}
            />
            {errors.email && (
              <span className="error-message show">{errors.email}</span>
            )}
          </div>

          {/* Campo Senha */}
          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <div className="input-wrapper">
              <InputText
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors({ ...errors, password: '' });
                  }
                }}
                placeholder="Digite sua senha"
                className={`w-full ${errors.password ? 'p-invalid' : ''}`}
                style={{
                  width: '100%',
                  padding: '10px 40px 10px 12px',
                  borderRadius: '6px',
                  border: errors.password
                    ? '2px solid #e74c3c'
                    : '2px solid #ddd',
                  fontSize: '14px',
                  transition: 'border-color 0.3s ease',
                }}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={togglePasswordVisibility}
                title={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {showPassword ? (
                  <i className="pi pi-eye-slash" style={{ fontSize: '1.2rem' }} />
                ) : (
                  <i className="pi pi-eye" style={{ fontSize: '1.2rem' }} />
                )}
              </button>
            </div>
            {errors.password && (
              <span className="error-message show">{errors.password}</span>
            )}
          </div>

          {/* Lembrar-me e Esqueceu a senha */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              gap: '10px',
            }}
          >
            <div className="remember-me">
              <Checkbox
                inputId="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.checked)}
              />
              <label htmlFor="rememberMe">Lembrar-me</label>
            </div>
            <div className="forgot-password">
              <a href="#forgot">Esqueceu a senha?</a>
            </div>
          </div>

          {/* Botão de Login */}
          <Button
            label={loading ? 'Entrando...' : 'Entrar'}
            onClick={handleSubmit}
            loading={loading}
            disabled={loading}
            className="login-button"
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '16px',
              fontWeight: '600',
            }}
          />
        </form>

        {/* Link para cadastro */}
        <div className="signup-link">
          Não tem uma conta? <a href="#signup">Cadastre-se aqui</a>
        </div>
      </div>
    </div>
  );
}
