import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import loginBg from '../../assets/login_bg.png';
import { Eye, EyeOff } from 'lucide-react';

const LoginPage = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    // simulate tiny delay
    await new Promise((r) => setTimeout(r, 400));
    const result = login(username.trim(), password);
    if (!result.success) {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      {/* Left panel */}
      <div style={styles.leftPanel}>
        <div style={styles.innerWrap}>
          {/* Logo */}
          <div style={styles.logo}>
            <div style={styles.logoIcon}>G+</div>
            <span style={styles.logoText}>GPLUS TRAVEL</span>
          </div>

          <h1 style={styles.title}>Đăng nhập</h1>
          <p style={styles.hint}>
            Demo: <strong>sale</strong> / <strong>operation</strong> / <strong>manager</strong> / <strong>admin</strong> &nbsp;•&nbsp; mật khẩu: <strong>123456</strong>
          </p>

          <form onSubmit={handleSubmit} style={styles.form} noValidate>
            {/* Tài khoản */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Tài khoản</label>
              <input
                style={styles.input}
                type="text"
                placeholder="Nhập tài khoản..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            {/* Mật khẩu */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Mật khẩu</label>
              <div style={{ position: 'relative' }}>
                <input
                  style={{ ...styles.input, paddingRight: 44 }}
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  style={styles.eyeBtn}
                  onClick={() => setShowPass((v) => !v)}
                  tabIndex={-1}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div style={styles.row}>
              <label style={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  style={{ marginRight: 6 }}
                />
                Ghi nhớ tài khoản
              </label>
              <button type="button" style={styles.forgotBtn}>Quên mật khẩu?</button>
            </div>

            {/* Error */}
            {error && <div style={styles.errorMsg}>{error}</div>}

            {/* Submit */}
            <button type="submit" style={styles.submitBtn} disabled={loading}>
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>
          </form>
        </div>
      </div>

      {/* Right panel – background image */}
      <div style={{ ...styles.rightPanel, backgroundImage: `url(${loginBg})` }}>
        <div style={styles.rightOverlay}>
          <div style={styles.brandWrap}>
            <div style={styles.brandLogo}>G+</div>
            <div>
              <div style={styles.brandName}>GPLUS TRAVEL</div>
              <div style={styles.brandSub}>Best Wholesales Partner in Vietnam</div>
            </div>
          </div>
          <div style={styles.welcomeText}>
            <div style={styles.welcomeLine1}>Welcome To</div>
            <div style={styles.welcomeLine2}>Vietnam</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    display: 'flex',
    width: '100vw',
    height: '100vh',
    fontFamily: "'Inter', sans-serif",
    overflow: 'hidden',
  },
  leftPanel: {
    width: '400px',
    minWidth: '380px',
    background: '#0d1117',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  innerWrap: {
    width: '100%',
    maxWidth: 340,
    padding: '0 24px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 36,
  },
  logoIcon: {
    width: 38,
    height: 38,
    background: 'linear-gradient(135deg, #3fb950, #2ea043)',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800,
    fontSize: 14,
    color: '#fff',
  },
  logoText: {
    fontWeight: 700,
    fontSize: 16,
    color: '#e6edf3',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    color: '#e6edf3',
    marginBottom: 6,
  },
  hint: {
    fontSize: 11,
    color: '#7d8590',
    marginBottom: 28,
    lineHeight: 1.6,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 0,
  },
  fieldGroup: {
    marginBottom: 18,
  },
  label: {
    display: 'block',
    fontSize: 13,
    color: '#7d8590',
    marginBottom: 6,
  },
  input: {
    width: '100%',
    background: '#161b27',
    border: '1px solid #21262d',
    color: '#e6edf3',
    padding: '11px 14px',
    borderRadius: 7,
    fontSize: 14,
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.15s',
    fontFamily: 'inherit',
  },
  eyeBtn: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    color: '#7d8590',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    padding: 0,
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  checkLabel: {
    display: 'flex',
    alignItems: 'center',
    fontSize: 13,
    color: '#7d8590',
    cursor: 'pointer',
  },
  forgotBtn: {
    background: 'none',
    border: 'none',
    color: '#3B82F6',
    fontSize: 13,
    cursor: 'pointer',
    padding: 0,
    fontFamily: 'inherit',
  },
  errorMsg: {
    background: 'rgba(248,81,73,0.1)',
    border: '1px solid rgba(248,81,73,0.3)',
    color: '#f85149',
    fontSize: 13,
    padding: '10px 14px',
    borderRadius: 7,
    marginBottom: 16,
  },
  submitBtn: {
    width: '100%',
    background: '#3B82F6',
    color: '#fff',
    border: 'none',
    borderRadius: 7,
    padding: '12px',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background 0.15s',
    marginTop: 4,
  },
  rightPanel: {
    flex: 1,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
  },
  rightOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.6) 100%)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '36px 40px',
  },
  brandWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  brandLogo: {
    width: 52,
    height: 52,
    background: 'linear-gradient(135deg, #3fb950, #2ea043)',
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800,
    fontSize: 18,
    color: '#fff',
    flexShrink: 0,
  },
  brandName: {
    fontSize: 22,
    fontWeight: 800,
    color: '#fff',
    letterSpacing: 1,
  },
  brandSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    fontStyle: 'italic',
    marginTop: 2,
  },
  welcomeText: {
    textAlign: 'center',
    lineHeight: 1.1,
    textShadow: '2px 4px 12px rgba(0,0,0,0.6)',
  },
  welcomeLine1: {
    fontSize: 48,
    fontWeight: 700,
    color: '#fff',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  welcomeLine2: {
    fontSize: 96,
    fontWeight: 900,
    color: '#fff',
    fontStyle: 'italic',
    letterSpacing: -2,
  },
};

export default LoginPage;
