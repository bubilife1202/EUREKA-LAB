import { PlayerProgress } from '@/lib/types/chemistry'

interface PlayerStatsProps {
  progress: PlayerProgress
}

export default function PlayerStats({ progress }: PlayerStatsProps) {
  const expPercentage = (progress.experience / (progress.experience + progress.experienceToNextLevel)) * 100

  return (
    <div className="flex items-center gap-6">
      {/* 레벨 */}
      <div className="text-center">
        <div className="text-xs text-blue-200 mb-1">레벨</div>
        <div className="text-3xl font-bold text-yellow-400">{progress.level}</div>
      </div>

      {/* 경험치 바 */}
      <div className="min-w-[200px]">
        <div className="flex justify-between text-xs text-blue-200 mb-1">
          <span>{progress.title}</span>
          <span>{progress.experience} XP</span>
        </div>
        <div className="h-3 bg-black/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
            style={{ width: `${expPercentage}%` }}
          />
        </div>
        <div className="text-xs text-blue-300 mt-1 text-right">
          다음 레벨까지: {progress.experienceToNextLevel} XP
        </div>
      </div>

      {/* 발견한 원소 수 */}
      <div className="text-center">
        <div className="text-xs text-blue-200 mb-1">발견</div>
        <div className="text-2xl font-bold text-green-400">
          {progress.discoveredElements.length}
        </div>
        <div className="text-xs text-blue-300">원소</div>
      </div>

      {/* 완료한 반응 수 */}
      <div className="text-center">
        <div className="text-xs text-blue-200 mb-1">완료</div>
        <div className="text-2xl font-bold text-cyan-400">
          {progress.completedReactions.length}
        </div>
        <div className="text-xs text-blue-300">반응</div>
      </div>
    </div>
  )
}
