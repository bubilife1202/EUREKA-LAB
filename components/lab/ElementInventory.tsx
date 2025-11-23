import { ELEMENTS } from '@/lib/data/elements'

interface ElementInventoryProps {
  discoveredElements: string[]
  onElementClick: (elementId: string) => void
}

export default function ElementInventory({ discoveredElements, onElementClick }: ElementInventoryProps) {
  const availableElements = Object.values(ELEMENTS).filter(e =>
    discoveredElements.includes(e.id)
  )

  // 희귀도별 색상
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-400 bg-gray-500/20'
      case 'uncommon': return 'border-green-400 bg-green-500/20'
      case 'rare': return 'border-blue-400 bg-blue-500/20'
      case 'epic': return 'border-purple-400 bg-purple-500/20'
      case 'legendary': return 'border-yellow-400 bg-yellow-500/20 animate-pulse'
      default: return 'border-gray-400 bg-gray-500/20'
    }
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">📦 원소 인벤토리</h2>
        <div className="text-sm text-blue-200">
          {discoveredElements.length} / {Object.keys(ELEMENTS).length}
        </div>
      </div>

      <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
        {availableElements.map(element => (
          <button
            key={element.id}
            onClick={() => onElementClick(element.id)}
            className={`w-full p-4 rounded-xl border-2 ${getRarityColor(element.rarity)}
              hover:scale-105 transition-all duration-200 text-left group relative overflow-hidden`}
          >
            {/* 배경 그라데이션 효과 */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                background: `linear-gradient(135deg, ${element.color}00, ${element.color})`
              }}
            />

            <div className="relative z-10 flex items-center gap-3">
              {/* 아이콘 */}
              <div className="text-4xl group-hover:scale-125 transition-transform">
                {element.icon}
              </div>

              {/* 정보 */}
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">{element.symbol}</span>
                  {element.atomicNumber && (
                    <span className="text-xs text-blue-200">#{element.atomicNumber}</span>
                  )}
                </div>
                <div className="text-sm text-blue-100">{element.name}</div>
                <div className="text-xs text-blue-200">{element.nameEn}</div>
              </div>

              {/* 추가 버튼 표시 */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-2xl">➕</span>
              </div>
            </div>

            {/* Tooltip */}
            <div className="absolute left-0 right-0 bottom-0 bg-black/80 backdrop-blur-sm p-2
              translate-y-full group-hover:translate-y-0 transition-transform duration-200">
              <p className="text-xs text-blue-100">{element.description}</p>
              {element.funFact && (
                <p className="text-xs text-yellow-200 mt-1">💡 {element.funFact}</p>
              )}
            </div>
          </button>
        ))}
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </div>
  )
}
