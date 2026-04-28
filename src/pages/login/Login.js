import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/overview');
    }, 1200);
  };

  return (
    <div className="login-page">
      {/* Decorative blobs */}
      <div className="login-blob login-blob-1" />
      <div className="login-blob login-blob-2" />

      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <div className="login-logo-icon">G+</div>
          <span className="login-logo-text">GPLUS TRAVEL</span>
        </div>

        <h1 className="login-title">Chào mừng trở lại</h1>
        <p className="login-subtitle">Đăng nhập vào hệ thống quản lý của bạn</p>

        <form onSubmit={handleLogin} className="login-form">
          {/* Email */}
          <div className="login-field">
            <label className="login-label">Email</label>
            <div className="login-input-wrap">
              <Mail size={15} className="login-input-icon" />
              <input
                type="email"
                className="login-input"
                placeholder="sales@gplustravel.vn"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
          </div>

          {/* Password */}
          <div className="login-field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <label className="login-label" style={{ marginBottom: 0 }}>Mật khẩu</label>
              <span className="login-forgot">Quên mật khẩu?</span>
            </div>
            <div className="login-input-wrap">
              <Lock size={15} className="login-input-icon" />
              <input
                type={showPass ? 'text' : 'password'}
                className="login-input"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                style={{ paddingRight: 40 }}
              />
              <button
                type="button"
                className="login-eye-btn"
                onClick={() => setShowPass(v => !v)}
              >
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {/* Remember */}
          <label className="login-remember">
            <input type="checkbox" className="login-checkbox" />
            <span>Ghi nhớ đăng nhập</span>
          </label>

          <button type="submit" className={`login-btn${loading ? ' login-btn-loading' : ''}`} disabled={loading}>
            {loading ? (
              <span className="login-spinner" />
            ) : (
              <>Đăng nhập <ArrowRight size={16} /></>
            )}
          </button>
        </form>

        <div className="login-divider"><span>Hoặc đăng nhập nhanh với</span></div>

        <div className="login-demo-accounts">
          <div className="login-demo-label">Tài khoản demo</div>
          <div className="login-demo-grid">
            {[
              { role: 'Sales Executive', email: 'sales@gplus.vn' },
              { role: 'Điều hành',       email: 'ops@gplus.vn' },
            ].map(acc => (
              <button
                key={acc.role}
                type="button"
                className="login-demo-btn"
                onClick={() => {
                  setEmail(acc.email);
                  setPassword('demo1234');
                }}
              >
                <span className="login-demo-role">{acc.role}</span>
                <span className="login-demo-email">{acc.email}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="login-footer-text">
          © 2026 GPLUS TRAVEL. Hệ thống quản lý nội bộ.
        </p>
      </div>
    </div>
  );
};

export default Login;
