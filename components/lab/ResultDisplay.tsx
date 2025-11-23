import { ExperimentResult } from '@/lib/types/chemistry'
import { ELEMENTS } from '@/lib/data/elements'
import { useEffect, useState } from 'react'

interface ResultDisplayProps {
  result: ExperimentResult
}

export default function ResultDisplay({ result }: ResultDisplayProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const timer = setTimeout(() => setIsVisible(false), 5000)
    return () => clearTimeout(timer)
  }, [result])

  if (!isVisible) return null

  return (
    <div
      className={`animate-slide-down ${
        result.success
          ? 'bg-gradient-to-r from-green-500/90 to-emerald-500/90'
          : 'bg-gradient-to-r from-orange-500/90 to-red-500/90'
      } backdrop-blur-lg rounded-2xl p-6 border-2 ${
        result.success ? 'border-green-300' : 'border-orange-300'
      } shadow-2xl`}
    >
      <div className="flex items-start gap-4">
        {/* 아이콘 */}
        <div className="text-6xl animate-bounce">
          {result.success ? '🎉' : '🤔'}
        </div>

        {/* 메시지 */}
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-white mb-2">
            {result.success ? '실험 성공!' : '반응 없음'}
          </h3>
          <p className="text-lg text-white/90 mb-3">{result.message}</p>

          {/* 생성물 표시 */}
          {result.success && result.producedElements && result.producedElements.length > 0 && (
            <div className="bg-white/20 rounded-lg p-3 mb-3">
              <h4 className="text-sm font-semibold text-white mb-2">생성된 물질:</h4>
              <div className="flex flex-wrap gap-2">
                {result.producedElements.map((product, idx) => {
                  const element = ELEMENTS[product.elementId]
                  return (
                    <div
                      key={`${product.elementId}-${idx}`}
                      className="flex items-center gap-2 px-3 py-2 bg-white/30 rounded-lg border border-white/50"
                    >
                      <span className="text-3xl">{element?.icon}</span>
                      <span className="font-bold text-white text-lg">{element?.symbol}</span>
                      <span className="text-white">×{product.amount}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* 새 발견 */}
          {result.newDiscoveries && result.newDiscoveries.length > 0 && (
            <div className="bg-yellow-400/30 border-2 border-yellow-300 rounded-lg p-3 mb-3 animate-pulse">
              <h4 className="text-sm font-semibold text-white mb-2">🌟 새로운 발견!</h4>
              <div className="flex flex-wrap gap-2">
                {result.newDiscoveries.map((elementId) => {
                  const element = ELEMENTS[elementId]
                  return (
                    <div
                      key={elementId}
                      className="flex items-center gap-2 px-3 py-2 bg-white/40 rounded-lg"
                    >
                      <span className="text-2xl">{element?.icon}</span>
                      <span className="font-bold text-white">{element?.name}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* 경험치 획득 */}
          <div className="flex items-center gap-2">
            <span className="text-yellow-200 font-semibold">
              +{result.experienceGained} XP
            </span>
            {result.success && (
              <span className="text-white/80 text-sm">
                ({result.reactionId})
              </span>
            )}
          </div>
        </div>

        {/* 닫기 버튼 */}
        <button
          onClick={() => setIsVisible(false)}
          className="text-white/80 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* 시각 효과 */}
      {result.visualEffect && (
        <div className="absolute -top-4 -right-4 text-6xl animate-ping opacity-75">
          {result.visualEffect === 'explosion' && '💥'}
          {result.visualEffect === 'sparkle' && '✨'}
          {result.visualEffect === 'smoke' && '💨'}
          {result.visualEffect === 'glow' && '🌟'}
          {result.visualEffect === 'bubble' && '🫧'}
          {result.visualEffect === 'color-change' && '🌈'}
        </div>
      )}

      <style jsx>{`
        @keyframes slide-down {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-slide-down {
          animation: slide-down 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}
