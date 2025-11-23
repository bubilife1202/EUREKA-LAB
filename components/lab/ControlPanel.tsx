interface ControlPanelProps {
  temperature: number
  pressure: number
  onTemperatureChange: (temp: number) => void
  onPressureChange: (pressure: number) => void
}

export default function ControlPanel({
  temperature,
  pressure,
  onTemperatureChange,
  onPressureChange
}: ControlPanelProps) {
  // 온도를 켈빈에서 섭씨로 변환
  const celsiusTemp = temperature - 273.15

  // 프리셋 온도
  const tempPresets = [
    { name: '냉동', temp: 253, emoji: '❄️' }, // -20°C
    { name: '상온', temp: 298, emoji: '🌡️' }, // 25°C
    { name: '뜨거움', temp: 373, emoji: '🔥' }, // 100°C
    { name: '초고온', temp: 1273, emoji: '🌋' } // 1000°C
  ]

  // 프리셋 압력
  const pressurePresets = [
    { name: '진공', pressure: 0.1, emoji: '🌌' },
    { name: '1기압', pressure: 1, emoji: '🌍' },
    { name: '고압', pressure: 10, emoji: '💪' },
    { name: '초고압', pressure: 100, emoji: '💥' }
  ]

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
      <h2 className="text-2xl font-bold text-white mb-6">⚙️ 실험 조건 제어</h2>

      {/* 온도 조절 */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <label className="text-lg font-semibold text-white">🌡️ 온도</label>
          <div className="text-right">
            <div className="text-2xl font-bold text-orange-400">
              {celsiusTemp.toFixed(0)}°C
            </div>
            <div className="text-sm text-blue-200">{temperature.toFixed(0)} K</div>
          </div>
        </div>

        {/* 슬라이더 */}
        <input
          type="range"
          min="0"
          max="3000"
          step="10"
          value={temperature}
          onChange={(e) => onTemperatureChange(Number(e.target.value))}
          className="w-full h-3 rounded-lg appearance-none cursor-pointer
            bg-gradient-to-r from-blue-500 via-yellow-500 to-red-500"
          style={{
            background: `linear-gradient(to right,
              #3b82f6 0%,
              #22d3ee 20%,
              #eab308 50%,
              #f97316 75%,
              #ef4444 100%)`
          }}
        />

        {/* 프리셋 버튼 */}
        <div className="grid grid-cols-4 gap-2 mt-3">
          {tempPresets.map((preset) => (
            <button
              key={preset.name}
              onClick={() => onTemperatureChange(preset.temp)}
              className={`px-3 py-2 rounded-lg border-2 transition-all
                ${Math.abs(temperature - preset.temp) < 10
                  ? 'border-white bg-white/20 scale-105'
                  : 'border-white/30 bg-white/5 hover:bg-white/10'
                }`}
            >
              <div className="text-2xl mb-1">{preset.emoji}</div>
              <div className="text-xs text-white font-semibold">{preset.name}</div>
            </button>
          ))}
        </div>

        {/* 온도 효과 설명 */}
        <div className="mt-3 p-3 bg-black/30 rounded-lg">
          <p className="text-xs text-blue-200">
            {celsiusTemp < 0 && '🧊 물이 얼어요!'}
            {celsiusTemp >= 0 && celsiusTemp < 100 && '💧 대부분의 물질이 액체 상태예요.'}
            {celsiusTemp >= 100 && celsiusTemp < 1000 && '🔥 물이 끓고 많은 반응이 활발해져요!'}
            {celsiusTemp >= 1000 && '🌋 극한의 온도! 금속도 녹아요!'}
          </p>
        </div>
      </div>

      {/* 압력 조절 */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <label className="text-lg font-semibold text-white">💨 압력</label>
          <div className="text-right">
            <div className="text-2xl font-bold text-cyan-400">
              {pressure.toFixed(1)} atm
            </div>
            <div className="text-sm text-blue-200">{(pressure * 101.325).toFixed(0)} kPa</div>
          </div>
        </div>

        {/* 슬라이더 */}
        <input
          type="range"
          min="0.1"
          max="200"
          step="0.5"
          value={pressure}
          onChange={(e) => onPressureChange(Number(e.target.value))}
          className="w-full h-3 rounded-lg appearance-none cursor-pointer
            bg-gradient-to-r from-cyan-500 to-purple-500"
        />

        {/* 프리셋 버튼 */}
        <div className="grid grid-cols-4 gap-2 mt-3">
          {pressurePresets.map((preset) => (
            <button
              key={preset.name}
              onClick={() => onPressureChange(preset.pressure)}
              className={`px-3 py-2 rounded-lg border-2 transition-all
                ${Math.abs(pressure - preset.pressure) < 0.5
                  ? 'border-white bg-white/20 scale-105'
                  : 'border-white/30 bg-white/5 hover:bg-white/10'
                }`}
            >
              <div className="text-2xl mb-1">{preset.emoji}</div>
              <div className="text-xs text-white font-semibold">{preset.name}</div>
            </button>
          ))}
        </div>

        {/* 압력 효과 설명 */}
        <div className="mt-3 p-3 bg-black/30 rounded-lg">
          <p className="text-xs text-blue-200">
            {pressure < 1 && '🌌 압력이 낮아요. 물이 쉽게 끓어요!'}
            {pressure >= 1 && pressure < 10 && '🌍 일상적인 압력이에요.'}
            {pressure >= 10 && pressure < 100 && '💪 고압 상태! 특별한 반응이 일어날 수 있어요.'}
            {pressure >= 100 && '💥 극한의 압력! 다이아몬드도 만들 수 있어요!'}
          </p>
        </div>
      </div>

      {/* CSS for custom slider */}
      <style jsx>{`
        input[type='range']::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          border: 3px solid rgba(255, 255, 255, 0.5);
        }

        input[type='range']::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          border: 3px solid rgba(255, 255, 255, 0.5);
        }

        input[type='range']::-webkit-slider-runnable-track {
          height: 12px;
          border-radius: 6px;
        }

        input[type='range']::-moz-range-track {
          height: 12px;
          border-radius: 6px;
        }
      `}</style>
    </div>
  )
}
