import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function Account({ user, setUser }) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    setUser(null);
    navigate('/login');
  };

  const handleDeleteAccount = async () => {
    if (!showDeleteConfirm) {
      setShowDeleteConfirm(true);
      return;
    }

    try {
      setDeleting(true);
      await api.deleteAccount();
      localStorage.removeItem('accessToken');
      setUser(null);
      navigate('/login');
    } catch (error) {
      console.error('Failed to delete account:', error);
      alert('Failed to delete account. Please try again.');
      setDeleting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 page-enter">
      <h1 className="text-6xl font-lausanne mb-3" style={{ fontWeight: 300, letterSpacing: '-0.03em' }}>
        <span className="gradient-text">Account</span>
      </h1>
      <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
        Manage your account and preferences
      </p>

      <div className="space-y-6">
        {/* Profile Info Card */}
        <div className="glass-card p-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-lausanne mb-1" style={{ fontWeight: 300, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                {user?.name}
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>{user?.email}</p>
            </div>
            <div className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center text-3xl font-medium" style={{ color: 'var(--bg-primary)' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="glass-card" style={{ borderColor: 'var(--glass-border)' }}>
          {/* Profile Settings */}
          <button
            onClick={() => navigate('/profile')}
            className="w-full px-8 py-6 flex items-center justify-between hover:bg-white/5 transition-all"
            style={{ borderBottom: '1px solid var(--glass-border)' }}
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
                <svg className="w-6 h-6" style={{ color: 'var(--accent)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-medium text-base" style={{ color: 'var(--text-primary)' }}>Profile Settings</p>
                <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>Update your goals and TDEE</p>
              </div>
            </div>
            <svg className="w-5 h-5" style={{ color: 'var(--text-tertiary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Help & Support */}
          <a
            href="https://github.com/anthropics/crisp-ai/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-8 py-6 flex items-center justify-between hover:bg-white/5 transition-all"
            style={{ borderBottom: '1px solid var(--glass-border)' }}
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
                <svg className="w-6 h-6" style={{ color: 'var(--accent)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-medium text-base" style={{ color: 'var(--text-primary)' }}>Help & Support</p>
                <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>Get help or report issues</p>
              </div>
            </div>
            <svg className="w-5 h-5" style={{ color: 'var(--text-tertiary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full px-8 py-6 flex items-center justify-between hover:bg-white/5 transition-all"
            style={{ borderBottom: '1px solid var(--glass-border)' }}
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
                <svg className="w-6 h-6" style={{ color: 'var(--accent)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-medium text-base" style={{ color: 'var(--text-primary)' }}>Logout</p>
                <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>Sign out of your account</p>
              </div>
            </div>
            <svg className="w-5 h-5" style={{ color: 'var(--text-tertiary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Delete Account */}
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full px-8 py-6 flex items-center justify-between hover:bg-red-500/10 transition-all"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center border border-red-500/30">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-medium text-base text-red-400">Delete Account</p>
                <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>Permanently delete your account</p>
              </div>
            </div>
            <svg className="w-5 h-5" style={{ color: 'var(--text-tertiary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50" style={{ background: 'rgba(0, 0, 0, 0.9)', backdropFilter: 'blur(12px)' }}>
          <div className="glass-card max-w-lg w-full p-8 animate-[fadeIn_0.3s_ease]">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-red-500/20 flex items-center justify-center border border-red-500/30">
                <svg className="w-7 h-7 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-lausanne" style={{ fontWeight: 300, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                  Delete Account?
                </h3>
                <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>This action cannot be undone</p>
              </div>
            </div>

            <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
              This will permanently delete your account and all associated data including:
            </p>

            <ul className="text-sm space-y-3 mb-8" style={{ color: 'var(--text-tertiary)' }}>
              <li className="flex items-center gap-3">
                <span className="text-red-400 text-lg">•</span> All calorie logs and meal history
              </li>
              <li className="flex items-center gap-3">
                <span className="text-red-400 text-lg">•</span> Chat conversations
              </li>
              <li className="flex items-center gap-3">
                <span className="text-red-400 text-lg">•</span> Profile and goals
              </li>
            </ul>

            <div className="flex gap-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleting}
                className="flex-1 px-5 py-3.5 rounded-xl font-medium transition-all disabled:opacity-50 hover:scale-[1.02]"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="flex-1 px-5 py-3.5 bg-red-500 hover:bg-red-600 rounded-xl font-medium transition-all disabled:opacity-50 hover:scale-[1.02]"
              >
                {deleting ? 'Deleting...' : 'Delete Forever'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
