import { useState } from 'react';
import api from '../../utils/api';

export default function ManualEntryModal({ isOpen, onClose, macroType, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    foodName: '',
    quantity: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        foodName: formData.foodName || 'Manual Entry',
        quantity: formData.quantity || '1 serving',
        calories: parseFloat(formData.calories) || 0,
        protein: parseFloat(formData.protein) || 0,
        carbs: parseFloat(formData.carbs) || 0,
        fat: parseFloat(formData.fat) || 0,
      };

      await api.addManualEntry(data);

      if (onSuccess) onSuccess();

      setFormData({
        foodName: '',
        quantity: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
      });
      onClose();
    } catch (error) {
      console.error('Failed to add entry:', error);
      alert('Failed to add entry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50" style={{ background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(12px)' }}>
      <div className="glass-card max-w-lg w-full p-8 animate-[fadeIn_0.3s_ease]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-lausanne gradient-text" style={{ fontWeight: 300, letterSpacing: '-0.01em' }}>
              Add Nutrition
            </h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              {macroType ? `Quick add ${macroType}` : 'Manual entry'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl hover:bg-white/10 transition-all flex items-center justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
              FOOD NAME (OPTIONAL)
            </label>
            <input
              type="text"
              name="foodName"
              value={formData.foodName}
              onChange={handleChange}
              placeholder="Grilled Chicken Breast"
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
              QUANTITY (OPTIONAL)
            </label>
            <input
              type="text"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="200g / 1 cup"
              className="input-field w-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                CALORIES <span style={{ color: 'var(--accent)' }}>*</span>
              </label>
              <input
                type="number"
                name="calories"
                value={formData.calories}
                onChange={handleChange}
                placeholder="0"
                min="0"
                step="1"
                required
                className="input-field w-full"
              />
            </div>

            <div>
              <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                PROTEIN (G)
              </label>
              <input
                type="number"
                name="protein"
                value={formData.protein}
                onChange={handleChange}
                placeholder="0"
                min="0"
                step="0.1"
                className="input-field w-full"
              />
            </div>

            <div>
              <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                CARBS (G)
              </label>
              <input
                type="number"
                name="carbs"
                value={formData.carbs}
                onChange={handleChange}
                placeholder="0"
                min="0"
                step="0.1"
                className="input-field w-full"
              />
            </div>

            <div>
              <label className="block text-xs font-medium tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>
                FAT (G)
              </label>
              <input
                type="number"
                name="fat"
                value={formData.fat}
                onChange={handleChange}
                placeholder="0"
                min="0"
                step="0.1"
                className="input-field w-full"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-6">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-5 py-3.5 bg-white/5 hover:bg-white/10 rounded-xl font-medium transition-all disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary"
            >
              {loading ? 'Adding...' : 'Add Entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
