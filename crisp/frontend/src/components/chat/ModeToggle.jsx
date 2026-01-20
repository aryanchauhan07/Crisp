export default function ModeToggle({ mode, setMode }) {
  return (
    <div className="flex space-x-2">
      <button
        onClick={() => setMode('meal')}
        className={`flex-1 px-4 py-3 rounded-lg font-semibold transition ${
          mode === 'meal' 
            ? 'bg-neon-green text-dark-bg' 
            : 'bg-dark-bg hover:bg-white/5'
        }`}
      >
        🥗 Meal
      </button>
      <button
        onClick={() => setMode('calories')}
        className={`flex-1 px-4 py-3 rounded-lg font-semibold transition ${
          mode === 'calories' 
            ? 'bg-neon-green text-dark-bg' 
            : 'bg-dark-bg hover:bg-white/5'
        }`}
      >
        🔥 Calories
      </button>
    </div>
  );
}
