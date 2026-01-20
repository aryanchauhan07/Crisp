import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import api from '../../utils/api';
import logo from "../../assets/logo.svg";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await api.post('/api/auth/logout', {});
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('accessToken');
      setUser(null);
      navigate('/login');
    }
  };

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      className={`font-lausanne transition-all duration-300 ${
        isActive(to)
          ? 'text-accent'
          : 'hover:text-accent'
      }`}
      style={{
        color: isActive(to) ? 'var(--accent)' : 'var(--text-secondary)',
        fontWeight: isActive(to) ? 500 : 400,
        letterSpacing: '-0.01em'
      }}
    >
      {children}
    </Link>
  );

  return (
    <nav className="glass-card m-6 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center">
          <img src={logo} className="h-10 transition-transform hover:scale-105" alt="Crisp AI" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/chat">Chat</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <NavLink to="/account">Account</NavLink>
        </div>

        {/* User Info & Mobile Menu Button */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20 text-sm font-medium" style={{ color: 'var(--accent)' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {user?.name}
            </span>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl transition-all hover:bg-white/5"
            style={{ color: 'var(--text-secondary)' }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t animate-[fadeIn_0.3s_ease]" style={{ borderColor: 'var(--glass-border)' }}>
          <div className="flex flex-col gap-4">
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-5 py-4 rounded-xl font-lausanne transition-all duration-300 ${
                isActive('/dashboard')
                  ? 'bg-accent/10 border border-accent/30'
                  : 'hover:bg-accent/5 hover:border hover:border-accent/20'
              }`}
              style={{
                color: isActive('/dashboard') ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: isActive('/dashboard') ? 500 : 400,
                letterSpacing: '-0.01em'
              }}
            >
              Dashboard
            </Link>
            <Link
              to="/chat"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-5 py-4 rounded-xl font-lausanne transition-all duration-300 ${
                isActive('/chat')
                  ? 'bg-accent/10 border border-accent/30'
                  : 'hover:bg-accent/5 hover:border hover:border-accent/20'
              }`}
              style={{
                color: isActive('/chat') ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: isActive('/chat') ? 500 : 400,
                letterSpacing: '-0.01em'
              }}
            >
              Chat
            </Link>
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-5 py-4 rounded-xl font-lausanne transition-all duration-300 ${
                isActive('/profile')
                  ? 'bg-accent/10 border border-accent/30'
                  : 'hover:bg-accent/5 hover:border hover:border-accent/20'
              }`}
              style={{
                color: isActive('/profile') ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: isActive('/profile') ? 500 : 400,
                letterSpacing: '-0.01em'
              }}
            >
              Profile
            </Link>
            <Link
              to="/account"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-5 py-4 rounded-xl font-lausanne transition-all duration-300 ${
                isActive('/account')
                  ? 'bg-accent/10 border border-accent/30'
                  : 'hover:bg-accent/5 hover:border hover:border-accent/20'
              }`}
              style={{
                color: isActive('/account') ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: isActive('/account') ? 500 : 400,
                letterSpacing: '-0.01em'
              }}
            >
              Account
            </Link>

            {/* User info in mobile */}
            <div className="lg:hidden px-4 py-3 mt-2 border-t" style={{ borderColor: 'var(--glass-border)' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20 text-base font-medium" style={{ color: 'var(--accent)' }}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{user?.email}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full mt-3 px-4 py-2.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-xl font-medium text-red-400 transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
