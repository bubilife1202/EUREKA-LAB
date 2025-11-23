import { ExperimentState } from '@/lib/types/chemistry'
import { ELEMENTS } from '@/lib/data/elements'
import { ChemistryEngine } from '@/lib/utils/chemistryEngine'

interface BeakerProps {
  state: ExperimentState
  onClear: () => void
  onExperiment: () => void
}

export default function Beaker({ state, onClear, onExperiment }: BeakerProps) {
  const hasElements = state.containedElements.length > 0

  // 비커 내 원소들의 평균 색상 계산 (시각적 효과)
  const getBeakerColor = () => {
    if (!hasElements) return '#6DB4E8'

    const colors = state.containedElements.map(e => {
      const element = ELEMENTS[e.elementId]
      return element?.color || '#6DB4E8'
    })

    // 간단히 첫 번째 원소의 색상 사용 (실제로는 블렌딩 알고리즘 사용 가능)
    return colors[0]
  }

  // 온도에 따른 상태 표시
  const getTemperatureEffect = () => {
    if (state.temperature > 1000) {
      return 'animate-pulse'
    } else if (state.temperature > 373) {
      return 'animate-bounce-slow'
    }
    return ''
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">🧪 실험 비커</h2>
        <button
          onClick={onClear}
          disabled={!hasElements}
          className="px-4 py-2 bg-red-500/20 border border-red-400 rounded-lg
            hover:bg-red-500/40 transition-colors disabled:opacity-30 disabled:cursor-not-allowed
            text-white text-sm"
        >
          🗑️ 비우기
        </button>
      </div>

      {/* 비커 시각화 */}
      <div className="relative mx-auto w-full max-w-md aspect-square mb-6">
        {/* 비커 모양 */}
        <div className="absolute inset-0 flex items-end justify-center">
          <div className="relative w-3/4 h-4/5 border-4 border-white/50 rounded-b-full bg-gradient-to-b from-transparent to-white/5">
            {/* 액체 표현 */}
            {hasElements && (
              <div
                className={`absolute bottom-0 left-0 right-0 rounded-b-full transition-all duration-500 ${getTemperatureEffect()}`}
                style={{
                  height: `${Math.min(state.containedElements.length * 20, 100)}%`,
                  background: `linear-gradient(to top, ${getBeakerColor()}, ${getBeakerColor()}80)`,
                  opacity: 0.7
                }}
              >
                {/* 기포 효과 (온도가 끓는점 이상일 때) */}
                {state.temperature > 373 && (
                  <>
                    <div className="absolute w-4 h-4 bg-white/50 rounded-full bottom-10 left-1/4 animate-float" />
                    <div className="absolute w-3 h-3 bg-white/50 rounded-full bottom-5 left-1/2 animate-float" style={{ animationDelay: '0.5s' }} />
                    <div className="absolute w-4 h-4 bg-white/50 rounded-full bottom-8 right-1/4 animate-float" style={{ animationDelay: '1s' }} />
                  </>
                )}

                {/* 얼음 효과 (온도가 어는점 이하일 때) */}
                {state.temperature < 273 && (
                  <div className="absolute inset-0 bg-blue-300/30 rounded-b-full" />
                )}
              </div>
            )}

            {/* 빈 비커 안내 */}
            {!hasElements && (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white/50 text-center">
                  왼쪽에서 원소를<br />클릭하여 추가하세요
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 온도/압력 표시 */}
        <div className="absolute top-4 right-4 text-right space-y-1">
          <div className="text-sm text-white bg-black/50 px-3 py-1 rounded-full">
            🌡️ {(state.temperature - 273.15).toFixed(0)}°C
          </div>
          <div className="text-sm text-white bg-black/50 px-3 py-1 rounded-full">
            💨 {state.pressure.toFixed(1)} atm
          </div>
        </div>
      </div>

      {/* 비커 내 원소 목록 */}
      {hasElements && (
        <div className="mb-4 p-4 bg-black/30 rounded-xl">
          <h3 className="text-sm font-semibold text-blue-200 mb-2">비커 내 원소:</h3>
          <div className="flex flex-wrap gap-2">
            {state.containedElements.map((item, idx) => {
              const element = ELEMENTS[item.elementId]
              const elementState = ChemistryEngine.getElementState(item.elementId, state.temperature)
              const stateEmoji = elementState === 'solid' ? '🧊' : elementState === 'liquid' ? '💧' : '💨'

              return (
                <div
                  key={`${item.elementId}-${idx}`}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/30"
                  style={{ backgroundColor: `${element?.color}40` }}
                >
                  <span className="text-2xl">{element?.icon}</span>
                  <span className="font-bold text-white">{element?.symbol}</span>
                  <span className="text-sm text-blue-100">×{item.amount}</span>
                  <span className="text-lg">{stateEmoji}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* 실험 시작 버튼 */}
      <button
        onClick={onExperiment}
        disabled={!hasElements}
        className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-600
          hover:from-pink-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700
          rounded-xl font-bold text-xl text-white shadow-lg
          transition-all duration-300 hover:scale-105 disabled:scale-100
          disabled:cursor-not-allowed disabled:opacity-50"
      >
        ⚗️ 실험 시작!
      </button>
    </div>
  )
}
