import { getPercentage } from '../../utils/formatters';

export default function StatsCard({ title, value, goal, unit, color }) {
  const percentage = getPercentage(value, goal);
  
  return (
    <div className="glass-card p-6 neon-glow">
      <h3 className="text-gray-400 text-sm mb-2">{title}</h3>
      <div className="flex items-baseline space-x-2 mb-4">
        <span className={`text-4xl font-bold text-${color}`}>{value}</span>
        <span className="text-gray-400">/ {goal} {unit}</span>
      </div>
      <div className="w-full bg-dark-bg rounded-full h-2 overflow-hidden">
        <div 
          className={`bg-${color} h-2 rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className="text-xs text-gray-400 mt-2">{percentage}% of daily goal</p>
    </div>
  );
}
