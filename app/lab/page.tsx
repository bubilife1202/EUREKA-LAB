'use client'

import { useState } from 'react'
import { ELEMENTS } from '@/lib/data/elements'
import { REACTIONS } from '@/lib/data/reactions'
import { Element } from '@/lib/types/chemistry'

export default function LabPage() {
  // 발견한 원소들 (초기에는 기본 원소들만)
  const [discovered, setDiscovered] = useState<string[]>([
    'H', 'O', 'C', 'N', 'Na', 'Cl', 'Mg', 'S', 'Fe', 'Ca'
  ])

  // 선택된 원소들 (최대 2개)
  const [selectedElements, setSelectedElements] = useState<string[]>([])

  // 실험 결과
  const [result, setResult] = useState<{
    success: boolean
    message: string
    product?: string
    isNew?: boolean
  } | null>(null)

  // 애니메이션 상태
  const [animating, setAnimating] = useState(false)

  // 통계
  const [stats, setStats] = useState({
    experiments: 0,
    discoveries: 10,
    level: 1,
    xp: 0
  })

  // 원소 선택/선택 해제
  const toggleElement = (elementId: string) => {
    if (selectedElements.includes(elementId)) {
      setSelectedElements(selectedElements.filter(id => id !== elementId))
    } else if (selectedElements.length < 2) {
      setSelectedElements([...selectedElements, elementId])
    }
  }

  // 실험 수행
  const performExperiment = () => {
    if (selectedElements.length !== 2) {
      alert('원소를 2개 선택해주세요!')
      return
    }

    setAnimating(true)
    setStats(prev => ({ ...prev, experiments: prev.experiments + 1 }))

    // 반응 찾기 (양방향 체크)
    const reaction = Object.values(REACTIONS).find(r => {
      if (r.reactants.length !== 2) return false

      const reactantIds = r.reactants.map(r => r.elementId).sort()
      const selectedIds = [...selectedElements].sort()

      return reactantIds[0] === selectedIds[0] && reactantIds[1] === selectedIds[1]
    })

    setTimeout(() => {
      if (reaction && reaction.products.length > 0) {
        const productId = reaction.products[0].elementId
        const isNew = !discovered.includes(productId)

        setResult({
          success: true,
          message: reaction.description,
          product: productId,
          isNew
        })

        if (isNew) {
          setDiscovered([...discovered, productId])
          setStats(prev => ({
            ...prev,
            discoveries: prev.discoveries + 1,
            xp: prev.xp + 100,
            level: Math.floor((prev.xp + 100) / 200) + 1
          }))
        } else {
          setStats(prev => ({ ...prev, xp: prev.xp + 10 }))
        }
      } else {
        setResult({
          success: false,
          message: '이 조합으로는 아무 일도 일어나지 않았어요. 다른 원소를 시도해보세요!'
        })
        setStats(prev => ({ ...prev, xp: prev.xp + 5 }))
      }

      setAnimating(false)
      setSelectedElements([])
    }, 1500)
  }

  // 초기화
  const reset = () => {
    setSelectedElements([])
    setResult(null)
  }

  const availableElements = discovered.map(id => ELEMENTS[id]).filter(Boolean)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* 헤더 */}
      <header className="bg-black/40 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">⚗️ EUREKA LAB</h1>
              <p className="text-sm text-blue-200">원소를 조합하여 새로운 물질을 발견하세요!</p>
            </div>
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-xs text-blue-200">레벨</div>
                <div className="text-2xl font-bold text-yellow-400">{stats.level}</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-blue-200">발견</div>
                <div className="text-2xl font-bold text-green-400">{stats.discoveries}</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-blue-200">실험</div>
                <div className="text-2xl font-bold text-cyan-400">{stats.experiments}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">

          {/* 왼쪽: 원소 목록 */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h2 className="text-xl font-bold mb-4">🧪 사용 가능한 원소</h2>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {availableElements.map(element => (
                  <button
                    key={element.id}
                    onClick={() => toggleElement(element.id)}
                    disabled={selectedElements.length === 2 && !selectedElements.includes(element.id)}
                    className={`w-full p-4 rounded-xl border-2 transition-all duration-200
                      ${selectedElements.includes(element.id)
                        ? 'border-yellow-400 bg-yellow-500/30 scale-105 shadow-lg shadow-yellow-500/50'
                        : 'border-white/30 bg-white/5 hover:bg-white/10 hover:scale-105'
                      }
                      disabled:opacity-30 disabled:cursor-not-allowed`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{element.icon}</span>
                      <div className="flex-1 text-left">
                        <div className="text-xl font-bold">{element.symbol}</div>
                        <div className="text-sm text-blue-100">{element.name}</div>
                      </div>
                      {selectedElements.includes(element.id) && (
                        <span className="text-2xl">✓</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 중앙: 실험 공간 */}
          <div className="lg:col-span-2 space-y-6">

            {/* 조합 슬롯 */}
            <div className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur-lg rounded-2xl p-8 border-2 border-white/30">
              <h2 className="text-2xl font-bold mb-6 text-center">🔬 실험 조합</h2>

              <div className="flex items-center justify-center gap-8 mb-8">
                {/* 슬롯 1 */}
                <div className={`w-40 h-40 rounded-2xl border-4 border-dashed flex items-center justify-center
                  ${selectedElements[0] ? 'border-yellow-400 bg-yellow-500/20' : 'border-white/30 bg-white/5'}`}>
                  {selectedElements[0] ? (
                    <div className="text-center">
                      <div className="text-6xl mb-2">{ELEMENTS[selectedElements[0]]?.icon}</div>
                      <div className="text-xl font-bold">{ELEMENTS[selectedElements[0]]?.symbol}</div>
                    </div>
                  ) : (
                    <div className="text-white/50 text-center">
                      <div className="text-4xl mb-2">❓</div>
                      <div className="text-sm">원소 1</div>
                    </div>
                  )}
                </div>

                <div className="text-6xl font-bold">+</div>

                {/* 슬롯 2 */}
                <div className={`w-40 h-40 rounded-2xl border-4 border-dashed flex items-center justify-center
                  ${selectedElements[1] ? 'border-yellow-400 bg-yellow-500/20' : 'border-white/30 bg-white/5'}`}>
                  {selectedElements[1] ? (
                    <div className="text-center">
                      <div className="text-6xl mb-2">{ELEMENTS[selectedElements[1]]?.icon}</div>
                      <div className="text-xl font-bold">{ELEMENTS[selectedElements[1]]?.symbol}</div>
                    </div>
                  ) : (
                    <div className="text-white/50 text-center">
                      <div className="text-4xl mb-2">❓</div>
                      <div className="text-sm">원소 2</div>
                    </div>
                  )}
                </div>
              </div>

              {/* 버튼들 */}
              <div className="flex gap-4">
                <button
                  onClick={reset}
                  className="flex-1 py-4 bg-gray-600 hover:bg-gray-700 rounded-xl font-bold transition-all"
                >
                  🔄 초기화
                </button>
                <button
                  onClick={performExperiment}
                  disabled={selectedElements.length !== 2 || animating}
                  className="flex-1 py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700
                    disabled:from-gray-600 disabled:to-gray-700 rounded-xl font-bold text-xl
                    transition-all duration-300 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed
                    shadow-lg hover:shadow-pink-500/50"
                >
                  {animating ? '⚗️ 실험 중...' : '⚡ 반응 시작!'}
                </button>
              </div>
            </div>

            {/* 결과 표시 */}
            {result && (
              <div className={`animate-bounce-in ${
                result.success
                  ? 'bg-gradient-to-r from-green-500/90 to-emerald-500/90'
                  : 'bg-gradient-to-r from-orange-500/90 to-red-500/90'
              } backdrop-blur-lg rounded-2xl p-8 border-2 ${
                result.success ? 'border-green-300' : 'border-orange-300'
              } shadow-2xl`}>

                <div className="flex items-center gap-6">
                  <div className="text-8xl animate-bounce">
                    {result.success ? (result.isNew ? '🌟' : '✨') : '💨'}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-3xl font-bold mb-3">
                      {result.success ? (result.isNew ? '🎉 새로운 발견!' : '✅ 성공!') : '😅 실패'}
                    </h3>
                    <p className="text-xl mb-4">{result.message}</p>

                    {result.product && (
                      <div className="bg-white/20 rounded-xl p-6 border-2 border-white/50">
                        <div className="flex items-center gap-4">
                          <span className="text-7xl">{ELEMENTS[result.product]?.icon}</span>
                          <div>
                            <div className="text-4xl font-bold">{ELEMENTS[result.product]?.symbol}</div>
                            <div className="text-xl">{ELEMENTS[result.product]?.name}</div>
                            <div className="text-sm text-white/80 mt-2">
                              {ELEMENTS[result.product]?.description}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {result.isNew && (
                      <div className="mt-4 text-yellow-200 font-bold text-lg animate-pulse">
                        +100 XP | 새 원소 해금!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 힌트 섹션 */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-bold mb-3">💡 시작 힌트</h3>
              <div className="space-y-2 text-sm text-blue-200">
                <p>• <strong>H + O</strong> = 생명의 근원</p>
                <p>• <strong>Na + Cl</strong> = 부엌에서 찾을 수 있는 것</p>
                <p>• <strong>C + O</strong> = 우리가 내뱉는 것</p>
                <p>• <strong>Fe + O</strong> = 오래된 자전거에서 볼 수 있는 것</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes bounce-in {
          0% {
            transform: scale(0.3) translateY(-100px);
            opacity: 0;
          }
          50% {
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
      `}</style>
    </div>
  )
}
