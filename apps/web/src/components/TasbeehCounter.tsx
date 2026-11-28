import { useState, useEffect, useRef } from 'preact/hooks';

const PRESETS = [
  { name: 'SubhanAllah', arabic: 'سبحان الله', count: 33, color: 'bg-blue-500' },
  { name: 'Alhamdulillah', arabic: 'الحمد لله', count: 33, color: 'bg-green-500' },
  { name: 'Allahu Akbar', arabic: 'الله أكبر', count: 34, color: 'bg-amber-500' },
  { name: 'Astaghfirullah', arabic: 'أستغفر الله', count: 100, color: 'bg-purple-500' },
  { name: 'La ilaha illa Allah', arabic: 'لا إله إلا الله', count: 100, color: 'bg-red-500' },
  { name: 'Custom', arabic: '', count: 0, color: 'bg-gray-500' },
];

export default function TasbeehCounter() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(PRESETS[0].count);
  const [customDhikr, setCustomDhikr] = useState('');
  const [customTarget, setCustomTarget] = useState(33);
  const [vibration, setVibration] = useState(true);
  const [sound, setSound] = useState(false);
  const [totalCount, setTotalCount] = useState(() => parseInt(localStorage.getItem('tasbeeh_total') || '0'));
  const [sessionCount, setSessionCount] = useState(0);
  
  const vibrationRef = useRef(0);

  // Load saved state
  useEffect(() => {
    const saved = localStorage.getItem('tasbeeh_state');
    if (saved) {
      try {
        const state = JSON.parse(saved);
        if (state.activeIndex !== undefined) setActiveIndex(state.activeIndex);
        if (state.count !== undefined) setCount(state.count);
        if (state.target !== undefined) setTarget(state.target);
        if (state.customDhikr !== undefined) setCustomDhikr(state.customDhikr);
        if (state.customTarget !== undefined) setCustomTarget(state.customTarget);
        if (state.vibration !== undefined) setVibration(state.vibration);
        if (state.sound !== undefined) setSound(state.sound);
      } catch (e) {}
    }
  }, []);

  // Save state
  useEffect(() => {
    const state = {
      activeIndex,
      count,
      target,
      customDhikr,
      customTarget,
      vibration,
      sound,
    };
    localStorage.setItem('tasbeeh_state', JSON.stringify(state));
  }, [activeIndex, count, target, customDhikr, customTarget, vibration, sound]);

  // Update target when preset changes
  useEffect(() => {
    if (activeIndex < PRESETS.length - 1) {
      setTarget(PRESETS[activeIndex].count);
      setCount(0);
    } else {
      setTarget(customTarget);
    }
  }, [activeIndex]);

  const increment = () => {
    if (count < target) {
      setCount(c => c + 1);
      setSessionCount(s => s + 1);
      setTotalCount(t => t + 1);
      localStorage.setItem('tasbeeh_total', String(totalCount + 1));
      
      // Vibration
      if (vibration && navigator.vibrate) {
        navigator.vibrate(10);
      }
      // Sound (optional)
      if (sound) {
        // Could add audio context here
      }
    }
  };

  const decrement = () => {
    if (count > 0) {
      setCount(c => c - 1);
      if (sessionCount > 0) setSessionCount(s => s - 1);
    }
  };

  const reset = () => {
    setCount(0);
    setSessionCount(0);
  };

  const progress = target > 0 ? (count / target) * 100 : 0;
  const isComplete = count >= target && target > 0;

  const currentPreset = PRESETS[activeIndex];
  const displayName = activeIndex === PRESETS.length - 1 ? customDhikr || 'Custom' : currentPreset.name;
  const displayArabic = activeIndex === PRESETS.length - 1 ? '' : currentPreset.arabic;

  return (
    <div class="min-h-screen bg-primary-50 flex flex-col">
      {/* Header */}
      <header class="bg-white border-b border-primary-100 sticky top-0 z-50">
        <div class="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 class="text-xl font-bold text-primary-900">Tasbeeh Counter</h1>
          <div class="text-sm text-primary-500">Total: {totalCount.toLocaleString()}</div>
        </div>
      </header>

      <main class="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
        {/* Progress Ring */}
        <div class="flex justify-center mb-8">
          <div class="relative w-48 h-48">
            <svg class="w-full h-full transform -rotate-90">
              <circle
                cx="96" cy="96" r="90"
                fill="none"
                stroke="#E0DCCC"
                strokeWidth="8"
              />
              <circle
                cx="96" cy="96" r="90"
                fill="none"
                stroke="var(--color-primary-600)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={565.48}
                strokeDashoffset={565.48 - (565.48 * progress) / 100}
                class="transition-all duration-300"
              />
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <span class="text-4xl font-bold text-primary-900">{count}</span>
              <span class="text-primary-500">/ {target}</span>
              {isComplete && (
                <span class="text-green-600 text-sm font-medium mt-1">✓ Complete</span>
              )}
            </div>
          </div>
        </div>

        {/* Main Counter Button */}
        <button
          onClick={increment}
          disabled={isComplete}
          class="w-full max-w-xs mx-auto mb-8 py-12 px-8 rounded-2xl bg-primary-600 text-white font-bold text-4xl shadow-lg hover:bg-primary-700 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed focus:ring-4 focus:ring-primary-300"
          onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.98)'; }}
          onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
        >
          {isComplete ? '✓ Done' : count}
        </button>

        {/* Controls */}
        <div class="space-y-6">
          {/* Secondary Actions */}
          <div class="flex gap-4 justify-center">
            <button onClick={decrement} disabled={count === 0} class="btn-outline flex-1">
              − Decrement
            </button>
            <button onClick={reset} class="btn-outline flex-1">
              ↻ Reset
            </button>
          </div>

          {/* Preset Selector */}
          <div>
            <label class="block text-sm font-medium text-primary-700 mb-3">Select Dhikr</label>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {PRESETS.map((preset, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  class={`p-4 rounded-xl border-2 text-left transition-all ${
                    activeIndex === i
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-primary-100 hover:bg-primary-50'
                  }`}
                >
                  <div class="flex items-center gap-2 mb-1">
                    <span class="w-3 h-3 rounded-full {preset.color}"></span>
                    <span class="font-medium text-primary-900">{preset.name}</span>
                  </div>
                  <div class="text-sm text-primary-500">
                    {i === PRESETS.length - 1 ? `Target: ${customTarget}` : `×${preset.count}`}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Dhikr Input */}
          {activeIndex === PRESETS.length - 1 && (
            <div class="space-y-3 p-4 bg-primary-50 rounded-xl">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Dhikr Name (Arabic/English)</label>
                <input
                  type="text"
                  value={customDhikr}
                  onChange={e => setCustomDhikr(e.target.value)}
                  placeholder="Enter dhikr text..."
                  class="input"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Target Count</label>
                <input
                  type="number"
                  value={customTarget}
                  onChange={e => setCustomTarget(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                  max="1000"
                  class="input w-32"
                />
              </div>
            </div>
          )}

          {/* Settings */}
          <div class="p-4 bg-primary-50 rounded-xl space-y-3">
            <h3 class="font-medium text-primary-900">Settings</h3>
            <div class="flex items-center gap-3">
              <input
                type="checkbox"
                id="vibration"
                checked={vibration}
                onChange={e => setVibration(e.target.checked)}
                class="w-5 h-5 rounded border-primary-200 text-primary-600 focus:ring-primary-500"
              />
              <label for="vibration" class="text-sm text-primary-700">Haptic Vibration</label>
            </div>
            <div class="flex items-center gap-3">
              <input
                type="checkbox"
                id="sound"
                checked={sound}
                onChange={e => setSound(e.target.checked)}
                class="w-5 h-5 rounded border-primary-200 text-primary-600 focus:ring-primary-500"
              />
              <label for="sound" class="text-sm text-primary-700">Sound Effect</label>
            </div>
          </div>

          {/* Stats */}
          <div class="grid grid-cols-3 gap-4 text-center">
            <div class="p-4 bg-white rounded-xl border border-primary-100">
              <div class="text-2xl font-bold text-primary-900">{sessionCount}</div>
              <div class="text-xs text-primary-500">This Session</div>
            </div>
            <div class="p-4 bg-white rounded-xl border border-primary-100">
              <div class="text-2xl font-bold text-primary-900">{totalCount.toLocaleString()}</div>
              <div class="text-xs text-primary-500">All Time</div>
            </div>
            <div class="p-4 bg-white rounded-xl border border-primary-100">
              <div class="text-2xl font-bold text-primary-900">{Math.round(progress)}%</div>
              <div class="text-xs text-primary-500">Progress</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
