import { useState } from 'react';
import logo from '../assets/logo.svg';

export default function Login({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const body = isLogin
        ? { email: formData.email, password: formData.password }
        : formData;

      const response = await fetch(`${import.meta.env.VITE_API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('accessToken', data.accessToken);
        setUser(data.user);
      } else {
        setError(data.error || 'An error occurred');
      }
    } catch (err) {
      setError('Connection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20 blur-3xl"
             style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}></div>
      </div>

      {/* Auth Card */}
      <div className="relative w-full max-w-md">
        <div className="glass-card p-10 animate-[fadeIn_0.6s_ease]">
          {/* Logo & Title */}
          <div className="text-center mb-10">
            <img src={logo} className="h-12 mx-auto mb-6" alt="Crisp AI" />
            <h1 className="text-5xl font-lausanne mb-3" style={{ fontWeight: 300, letterSpacing: '-0.03em' }}>
              <span className="gradient-text">{isLogin ? 'Welcome back' : 'Get started'}</span>
            </h1>
            <p className="text-base" style={{ color: 'var(--text-tertiary)' }}>
              {isLogin ? 'Sign in to your account' : 'Create your account'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                  FULL NAME
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field w-full"
                  required={!isLogin}
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                EMAIL
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="input-field w-full"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                PASSWORD
              </label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="input-field w-full"
                required
              />
            </div>

            {error && (
              <div className="p-4 rounded-xl text-sm font-medium bg-red-500/10 border border-red-500/30 text-red-400 animate-[fadeIn_0.3s_ease]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-4 text-base mt-8"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--bg-primary)' }}></div>
                  <span>Processing...</span>
                </div>
              ) : (
                isLogin ? 'Sign in' : 'Create account'
              )}
            </button>
          </form>

          {/* Toggle Auth Mode */}
          <div className="mt-8 text-center">
            <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                  setFormData({ name: '', email: '', password: '' });
                }}
                className="ml-2 font-medium hover:underline transition-all"
                style={{ color: 'var(--accent)' }}
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center mt-8 text-sm" style={{ color: 'var(--text-tertiary)' }}>
          Your AI-powered fitness companion
        </p>
      </div>
    </div>
  );
}
