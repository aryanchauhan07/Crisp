import { useState } from 'react';
import api from '../utils/api';

export default function Profile({ user, setUser }) {
  const [goals, setGoals] = useState(user?.goals || {
    dailyCalories: 2000,
    dailyProtein: 150,
    dailyCarbs: 200,
    dailyFat: 65
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  // TDEE Calculator state
  const [tdeeForm, setTdeeForm] = useState({
    weight: user?.profile?.weight || '',
    height: user?.profile?.height || '',
    age: user?.profile?.age || '',
    gender: user?.profile?.gender || 'male',
    activityLevel: user?.profile?.activityLevel || 'moderate',
    goal: user?.profile?.goal || 'maintenance'
  });
  const [calculating, setCalculating] = useState(false);
  const [tdeeResults, setTdeeResults] = useState(null);
  const [tdeeMessage, setTdeeMessage] = useState('');

  const handleSave = async () => {
    setSaving(true);
    setMessage('');

    try {
      const data = await api.put('/api/profile/goals', goals);
      setUser(data.user);
      setMessage('Goals updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update goals');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field, value) => {
    setGoals({
      ...goals,
      [field]: parseInt(value) || 0
    });
  };

  const handleTdeeFormChange = (field, value) => {
    setTdeeForm({
      ...tdeeForm,
      [field]: value
    });
  };

  const handleCalculateTDEE = async () => {
    setCalculating(true);
    setTdeeMessage('');
    setTdeeResults(null);

    // Validate inputs
    if (!tdeeForm.weight || !tdeeForm.height || !tdeeForm.age) {
      setTdeeMessage('Please fill in all fields');
      setCalculating(false);
      return;
    }

    try {
      const data = await api.calculateTDEE({
        weight: parseFloat(tdeeForm.weight),
        height: parseFloat(tdeeForm.height),
        age: parseInt(tdeeForm.age),
        gender: tdeeForm.gender,
        activityLevel: tdeeForm.activityLevel,
        goal: tdeeForm.goal
      });

      setTdeeResults(data);
      setTdeeMessage('TDEE calculated successfully!');
    } catch (error) {
      console.error('Failed to calculate TDEE:', error);
      setTdeeMessage('Failed to calculate TDEE. Please try again.');
    } finally {
      setCalculating(false);
    }
  };

  const handleApplyTDEE = () => {
    if (!tdeeResults) return;

    setGoals({
      dailyCalories: Math.round(tdeeResults.recommendedMacros.dailyCalories),
      dailyProtein: Math.round(tdeeResults.recommendedMacros.dailyProtein),
      dailyCarbs: Math.round(tdeeResults.recommendedMacros.dailyCarbs),
      dailyFat: Math.round(tdeeResults.recommendedMacros.dailyFat)
    });

    setTdeeMessage('TDEE results applied to your goals! Scroll down to save.');
    setTimeout(() => setTdeeMessage(''), 3000);
  };

  return (
    <div className="max-w-3xl space-y-8 page-enter">
      <div>
        <h1 className="text-6xl font-lausanne mb-3" style={{ fontWeight: 300, letterSpacing: '-0.03em' }}>
          <span className="gradient-text">Profile</span>
        </h1>
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>Manage your fitness goals</p>
      </div>

      {/* TDEE Calculator */}
      <div className="glass-card p-8">
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/20">
              <svg className="w-7 h-7" style={{ color: 'var(--accent)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-lausanne gradient-text" style={{ fontWeight: 300, letterSpacing: '-0.02em' }}>
                TDEE Calculator
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
                Calculate your Total Daily Energy Expenditure
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Weight */}
            <div>
              <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                WEIGHT (KG)
              </label>
              <input
                type="number"
                value={tdeeForm.weight}
                onChange={(e) => handleTdeeFormChange('weight', e.target.value)}
                placeholder="70"
                className="input-field w-full"
              />
            </div>

            {/* Height */}
            <div>
              <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                HEIGHT (CM)
              </label>
              <input
                type="number"
                value={tdeeForm.height}
                onChange={(e) => handleTdeeFormChange('height', e.target.value)}
                placeholder="175"
                className="input-field w-full"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                AGE (YEARS)
              </label>
              <input
                type="number"
                value={tdeeForm.age}
                onChange={(e) => handleTdeeFormChange('age', e.target.value)}
                placeholder="25"
                className="input-field w-full"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                GENDER
              </label>
              <select
                value={tdeeForm.gender}
                onChange={(e) => handleTdeeFormChange('gender', e.target.value)}
                className="input-field w-full"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Activity Level */}
          <div>
            <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
              ACTIVITY LEVEL
            </label>
            <select
              value={tdeeForm.activityLevel}
              onChange={(e) => handleTdeeFormChange('activityLevel', e.target.value)}
              className="input-field w-full"
            >
              <option value="sedentary">Sedentary (little or no exercise)</option>
              <option value="light">Light (exercise 1-3 days/week)</option>
              <option value="moderate">Moderate (exercise 3-5 days/week)</option>
              <option value="active">Active (exercise 6-7 days/week)</option>
              <option value="very_active">Very Active (intense exercise daily)</option>
            </select>
          </div>

          {/* Goal */}
          <div>
            <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
              GOAL
            </label>
            <select
              value={tdeeForm.goal}
              onChange={(e) => handleTdeeFormChange('goal', e.target.value)}
              className="input-field w-full"
            >
              <option value="fat_loss">Fat Loss (calorie deficit)</option>
              <option value="maintenance">Maintenance (maintain weight)</option>
              <option value="muscle_gain">Muscle Gain (calorie surplus)</option>
            </select>
          </div>

          {/* Calculate Button */}
          <button
            onClick={handleCalculateTDEE}
            disabled={calculating}
            className="btn-primary w-full py-4"
          >
            {calculating ? 'Calculating...' : 'Calculate TDEE'}
          </button>

          {/* TDEE Message */}
          {tdeeMessage && (
            <div className={`p-4 rounded-xl text-sm font-medium ${
              tdeeMessage.includes('success') || tdeeMessage.includes('applied')
                ? 'bg-accent/10 border border-accent/30'
                : 'bg-red-500/10 border border-red-500/30 text-red-400'
            }`} style={{ color: tdeeMessage.includes('success') || tdeeMessage.includes('applied') ? 'var(--accent)' : undefined }}>
              {tdeeMessage}
            </div>
          )}

          {/* TDEE Results */}
          {tdeeResults && (
            <div className="space-y-6 pt-6" style={{ borderTop: '1px solid var(--glass-border)' }}>
              <h3 className="text-2xl font-lausanne" style={{ fontWeight: 300, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                Your Results
              </h3>

              <div className="grid grid-cols-2 gap-5">
                <div className="blur-panel p-6 rounded-xl">
                  <p className="text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                    BMR
                  </p>
                  <p className="text-3xl font-lausanne" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
                    {Math.round(tdeeResults.bmr)}
                    <span className="text-sm ml-2" style={{ color: 'var(--text-tertiary)' }}>kcal/day</span>
                  </p>
                </div>

                <div className="blur-panel p-6 rounded-xl">
                  <p className="text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                    TDEE
                  </p>
                  <p className="text-3xl font-lausanne gradient-text" style={{ fontWeight: 300 }}>
                    {Math.round(tdeeResults.tdee)}
                    <span className="text-sm ml-2" style={{ color: 'var(--text-tertiary)' }}>kcal/day</span>
                  </p>
                </div>
              </div>

              <div className="glass-card p-6 border-accent/20">
                <p className="text-xs font-medium tracking-wider mb-5" style={{ color: 'var(--accent)', letterSpacing: '0.08em' }}>
                  RECOMMENDED DAILY INTAKE
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
                  <div>
                    <p className="text-xs mb-2" style={{ color: 'var(--text-tertiary)' }}>CALORIES</p>
                    <p className="text-2xl font-lausanne" style={{ fontWeight: 300, color: 'var(--accent)' }}>
                      {Math.round(tdeeResults.recommendedMacros.dailyCalories)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs mb-2" style={{ color: 'var(--text-tertiary)' }}>PROTEIN</p>
                    <p className="text-2xl font-lausanne" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
                      {Math.round(tdeeResults.recommendedMacros.dailyProtein)}g
                    </p>
                  </div>
                  <div>
                    <p className="text-xs mb-2" style={{ color: 'var(--text-tertiary)' }}>CARBS</p>
                    <p className="text-2xl font-lausanne" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
                      {Math.round(tdeeResults.recommendedMacros.dailyCarbs)}g
                    </p>
                  </div>
                  <div>
                    <p className="text-xs mb-2" style={{ color: 'var(--text-tertiary)' }}>FAT</p>
                    <p className="text-2xl font-lausanne" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
                      {Math.round(tdeeResults.recommendedMacros.dailyFat)}g
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleApplyTDEE}
                className="w-full p-4 rounded-xl font-medium transition-all hover:scale-[1.02]"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--accent)',
                  color: 'var(--text-primary)'
                }}
              >
                Apply These Results to My Goals
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Manual Goals Editor */}
      <div className="glass-card p-8">
        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/20">
              <svg className="w-7 h-7" style={{ color: 'var(--accent)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-lausanne" style={{ fontWeight: 300, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                Manual Goals
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
                Or set your daily targets manually
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
              DAILY CALORIE GOAL
            </label>
            <input
              type="number"
              value={goals.dailyCalories}
              onChange={(e) => handleChange('dailyCalories', e.target.value)}
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
              DAILY PROTEIN GOAL (G)
            </label>
            <input
              type="number"
              value={goals.dailyProtein}
              onChange={(e) => handleChange('dailyProtein', e.target.value)}
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
              DAILY CARBS GOAL (G)
            </label>
            <input
              type="number"
              value={goals.dailyCarbs}
              onChange={(e) => handleChange('dailyCarbs', e.target.value)}
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
              DAILY FAT GOAL (G)
            </label>
            <input
              type="number"
              value={goals.dailyFat}
              onChange={(e) => handleChange('dailyFat', e.target.value)}
              className="input-field w-full"
            />
          </div>

          {message && (
            <div className={`p-4 rounded-xl text-sm font-medium ${
              message.includes('success')
                ? 'bg-accent/10 border border-accent/30'
                : 'bg-red-500/10 border border-red-500/30 text-red-400'
            }`} style={{ color: message.includes('success') ? 'var(--accent)' : undefined }}>
              {message}
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary w-full py-4"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
