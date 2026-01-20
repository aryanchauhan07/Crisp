import { useState, useEffect } from 'react';
import api from '../utils/api';
import ManualEntryModal from '../components/dashboard/ManualEntryModal';

export default function Dashboard({ user, setUser }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showManualModal, setShowManualModal] = useState(false);
  const [selectedMacro, setSelectedMacro] = useState(null);
  const [viewMode, setViewMode] = useState('today');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchStats();
    if (viewMode !== 'today') {
      fetchHistory();
    }

    const handleCaloriesUpdated = () => {
      fetchStats();
    };

    window.addEventListener('caloriesUpdated', handleCaloriesUpdated);

    const interval = setInterval(() => {
      fetchStats();
    }, 30000);

    return () => {
      window.removeEventListener('caloriesUpdated', handleCaloriesUpdated);
      clearInterval(interval);
    };
  }, [viewMode]);

  const fetchStats = async () => {
    try {
      const data = await api.get('/api/analytics/daily');
      setStats(data.stats);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      if (viewMode === 'weekly') {
        const data = await api.getWeeklyHistory();
        setHistory(data.history || []);
      } else if (viewMode === 'monthly') {
        const data = await api.getMonthlyHistory();
        setHistory(data.history || []);
      }
    } catch (error) {
      console.error('Failed to fetch history:', error);
    }
  };

  const openManualEntry = (macroType) => {
    setSelectedMacro(macroType);
    setShowManualModal(true);
  };

  const handleManualEntrySuccess = () => {
    fetchStats();
    window.dispatchEvent(new Event('caloriesUpdated'));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
      </div>
    );
  }

  const consumed = stats?.consumed || { calories: 0, protein: 0, carbs: 0, fat: 0 };
  const goals = user?.goals || { dailyCalories: 2000, dailyProtein: 150, dailyCarbs: 200, dailyFat: 65 };

  const getPercentage = (value, goal) => Math.min((value / goal) * 100, 100);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="page-enter space-y-10 pb-12">
      {/* Apple-style Minimal Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.08em' }}>
            {today.toUpperCase()}
          </p>
          <h1 className="text-6xl font-lausanne mt-2" style={{ fontWeight: 300, letterSpacing: '-0.03em' }}>
            <span className="gradient-text">Activity</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Minimal View Toggle */}
          <div className="blur-panel rounded-2xl p-1.5 flex gap-1">
            <button
              onClick={() => setViewMode('today')}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                viewMode === 'today'
                  ? 'bg-accent text-black'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setViewMode('weekly')}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                viewMode === 'weekly'
                  ? 'bg-accent text-black'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setViewMode('monthly')}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                viewMode === 'monthly'
                  ? 'bg-accent text-black'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Month
            </button>
          </div>

          <button
            onClick={fetchStats}
            className="blur-panel p-3 rounded-xl hover:bg-white/10 transition-all"
            aria-label="Refresh"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      </div>

      {/* Today View - Premium Stats Grid */}
      {viewMode === 'today' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Calories Card */}
          <div className="stat-card group" onClick={() => openManualEntry('calories')}>
            <div className="flex justify-between items-start mb-6">
              <div className="flex-1">
                <p className="text-xs font-medium tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>
                  CALORIES
                </p>
                <div className="ultra-number mb-1">
                  {Math.round(consumed.calories)}
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                  of {goals.dailyCalories.toLocaleString()} kcal
                </p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 transition-all p-2.5 rounded-xl hover:bg-accent/10">
                <svg className="w-5 h-5" style={{ color: 'var(--accent)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            {/* Premium Progress Bar */}
            <div className="relative h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
              <div
                className="absolute top-0 left-0 h-full transition-all duration-700 ease-out"
                style={{
                  width: `${getPercentage(consumed.calories, goals.dailyCalories)}%`,
                  background: 'linear-gradient(90deg, var(--accent), #ffffff)',
                }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs font-medium">
              <span style={{ color: 'var(--text-tertiary)' }}>
                {Math.round(getPercentage(consumed.calories, goals.dailyCalories))}%
              </span>
              <span style={{ color: 'var(--accent)' }}>
                {(goals.dailyCalories - Math.round(consumed.calories)).toLocaleString()} left
              </span>
            </div>
          </div>

          {/* Protein Card */}
          <div className="stat-card group" onClick={() => openManualEntry('protein')}>
            <div className="flex justify-between items-start mb-6">
              <div className="flex-1">
                <p className="text-xs font-medium tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>
                  PROTEIN
                </p>
                <div className="ultra-number mb-1" style={{ background: 'linear-gradient(135deg, #60a5fa 0%, rgba(255, 255, 255, 0.9) 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {Math.round(consumed.protein)}
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                  of {goals.dailyProtein}g
                </p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 transition-all p-2.5 rounded-xl hover:bg-blue-400/10">
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            <div className="relative h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
              <div
                className="absolute top-0 left-0 h-full bg-blue-400 transition-all duration-700 ease-out"
                style={{ width: `${getPercentage(consumed.protein, goals.dailyProtein)}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs font-medium">
              <span style={{ color: 'var(--text-tertiary)' }}>
                {Math.round(getPercentage(consumed.protein, goals.dailyProtein))}%
              </span>
              <span className="text-blue-400">
                {goals.dailyProtein - Math.round(consumed.protein)}g left
              </span>
            </div>
          </div>

          {/* Carbs Card */}
          <div className="stat-card group" onClick={() => openManualEntry('carbs')}>
            <div className="flex justify-between items-start mb-6">
              <div className="flex-1">
                <p className="text-xs font-medium tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>
                  CARBS
                </p>
                <div className="ultra-number mb-1" style={{ background: 'linear-gradient(135deg, #fbbf24 0%, rgba(255, 255, 255, 0.9) 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {Math.round(consumed.carbs)}
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                  of {goals.dailyCarbs}g
                </p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 transition-all p-2.5 rounded-xl hover:bg-yellow-400/10">
                <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            <div className="relative h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
              <div
                className="absolute top-0 left-0 h-full bg-yellow-400 transition-all duration-700 ease-out"
                style={{ width: `${getPercentage(consumed.carbs, goals.dailyCarbs)}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs font-medium">
              <span style={{ color: 'var(--text-tertiary)' }}>
                {Math.round(getPercentage(consumed.carbs, goals.dailyCarbs))}%
              </span>
              <span className="text-yellow-400">
                {goals.dailyCarbs - Math.round(consumed.carbs)}g left
              </span>
            </div>
          </div>

          {/* Fat Card */}
          <div className="stat-card group" onClick={() => openManualEntry('fat')}>
            <div className="flex justify-between items-start mb-6">
              <div className="flex-1">
                <p className="text-xs font-medium tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>
                  FAT
                </p>
                <div className="ultra-number mb-1" style={{ background: 'linear-gradient(135deg, #c084fc 0%, rgba(255, 255, 255, 0.9) 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {Math.round(consumed.fat)}
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                  of {goals.dailyFat}g
                </p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 transition-all p-2.5 rounded-xl hover:bg-purple-400/10">
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            <div className="relative h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
              <div
                className="absolute top-0 left-0 h-full bg-purple-400 transition-all duration-700 ease-out"
                style={{ width: `${getPercentage(consumed.fat, goals.dailyFat)}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs font-medium">
              <span style={{ color: 'var(--text-tertiary)' }}>
                {Math.round(getPercentage(consumed.fat, goals.dailyFat))}%
              </span>
              <span className="text-purple-400">
                {goals.dailyFat - Math.round(consumed.fat)}g left
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Premium History View */}
      {(viewMode === 'weekly' || viewMode === 'monthly') && (
        <div className="glass-card p-10">
          <h3 className="text-3xl font-lausanne mb-8" style={{ fontWeight: 300, letterSpacing: '-0.02em' }}>
            <span className="gradient-text">
              {viewMode === 'weekly' ? 'Weekly History' : 'Monthly History'}
            </span>
          </h3>

          {history.length === 0 ? (
            <div className="text-center py-20" style={{ color: 'var(--text-tertiary)' }}>
              <svg className="w-20 h-20 mx-auto mb-6 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <p className="text-lg font-medium mb-2">No Data Yet</p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Start logging meals to build your wellness journal
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((day, index) => (
                <div
                  key={index}
                  className="blur-panel rounded-2xl p-5 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {new Date(day.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full bg-white/5" style={{ color: 'var(--text-tertiary)' }}>
                      {day.entryCount} {day.entryCount === 1 ? 'entry' : 'entries'}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-6">
                    <div>
                      <p className="text-xs mb-1.5" style={{ color: 'var(--text-tertiary)' }}>Calories</p>
                      <p className="text-2xl font-lausanne gradient-text" style={{ fontWeight: 300 }}>
                        {Math.round(day.totals.calories)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs mb-1.5" style={{ color: 'var(--text-tertiary)' }}>Protein</p>
                      <p className="text-2xl font-lausanne text-blue-400" style={{ fontWeight: 300 }}>
                        {Math.round(day.totals.protein)}g
                      </p>
                    </div>
                    <div>
                      <p className="text-xs mb-1.5" style={{ color: 'var(--text-tertiary)' }}>Carbs</p>
                      <p className="text-2xl font-lausanne text-yellow-400" style={{ fontWeight: 300 }}>
                        {Math.round(day.totals.carbs)}g
                      </p>
                    </div>
                    <div>
                      <p className="text-xs mb-1.5" style={{ color: 'var(--text-tertiary)' }}>Fat</p>
                      <p className="text-2xl font-lausanne text-purple-400" style={{ fontWeight: 300 }}>
                        {Math.round(day.totals.fat)}g
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Manual Entry Modal */}
      <ManualEntryModal
        isOpen={showManualModal}
        onClose={() => setShowManualModal(false)}
        macroType={selectedMacro}
        onSuccess={handleManualEntrySuccess}
      />
    </div>
  );
}
