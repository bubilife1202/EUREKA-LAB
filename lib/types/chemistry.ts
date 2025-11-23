/**
 * EUREKA LAB - Chemistry Module Type Definitions
 * 화학 실험 시뮬레이션을 위한 타입 정의
 */

// 원소의 상태
export type ElementState = 'solid' | 'liquid' | 'gas' | 'plasma'

// 원소 카테고리
export type ElementCategory =
  | 'nonmetal'      // 비금속
  | 'noble-gas'     // 비활성 기체
  | 'alkali'        // 알칼리 금속
  | 'alkaline'      // 알칼리 토금속
  | 'metalloid'     // 준금속
  | 'halogen'       // 할로겐
  | 'metal'         // 금속
  | 'transition'    // 전이 금속
  | 'lanthanide'    // 란타넘족
  | 'actinide'      // 악티늄족

// 원소 데이터 구조
export interface Element {
  id: string                    // 고유 ID (예: 'H', 'O', 'H2O')
  symbol: string                // 화학 기호 (예: 'H', 'O')
  name: string                  // 한글 이름 (예: '수소', '산소')
  nameEn: string                // 영문 이름 (예: 'Hydrogen', 'Oxygen')
  atomicNumber?: number         // 원자 번호 (화합물은 undefined)
  atomicMass: number            // 원자량/분자량
  category: ElementCategory     // 원소 분류

  // 물리적 특성
  meltingPoint: number          // 녹는점 (K)
  boilingPoint: number          // 끓는점 (K)
  density: number               // 밀도 (g/cm³)

  // 게임 속성
  color: string                 // 시각적 표현 색상 (hex)
  icon: string                  // 이모지 또는 아이콘
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' // 희귀도
  discoverable: boolean         // 처음부터 사용 가능한지 여부

  // 설명
  description: string           // 원소에 대한 설명
  funFact?: string             // 재미있는 사실
}

// 반응 타입
export type ReactionType =
  | 'combination'      // 화합 (A + B → AB)
  | 'decomposition'    // 분해 (AB → A + B)
  | 'displacement'     // 치환 (AB + C → AC + B)
  | 'redox'           // 산화환원
  | 'acid-base'       // 산-염기
  | 'precipitation'   // 침전

// 화학 반응 데이터 구조
export interface ChemicalReaction {
  id: string                           // 반응 고유 ID
  type: ReactionType                   // 반응 타입

  // 반응물과 생성물
  reactants: {                         // 반응물 (최대 3개)
    elementId: string
    amount: number                     // 몰 비율
  }[]
  products: {                          // 생성물
    elementId: string
    amount: number
  }[]

  // 반응 조건
  conditions: {
    minTemperature: number             // 최소 온도 (K)
    maxTemperature?: number            // 최대 온도 (없으면 무제한)
    minPressure: number                // 최소 압력 (atm)
    maxPressure?: number               // 최대 압력
    catalyst?: string                  // 촉매 필요 시
  }

  // 반응 특성
  energyChange: number                 // 에너지 변화 (kJ/mol, + = 흡열, - = 발열)
  isReversible: boolean                // 가역 반응 여부
  speed: 'instant' | 'fast' | 'medium' | 'slow' // 반응 속도

  // 게임 속성
  difficulty: 1 | 2 | 3 | 4 | 5        // 난이도 (1=쉬움, 5=어려움)
  unlockLevel: number                  // 해금 레벨
  experienceReward: number             // 획득 경험치

  // 시각 효과
  visualEffect?: 'explosion' | 'smoke' | 'sparkle' | 'glow' | 'bubble' | 'color-change'
  soundEffect?: string                 // 사운드 효과

  // 설명
  description: string                  // 반응 설명
  educationalNote?: string             // 교육적 설명
}

// 실험 환경 상태
export interface ExperimentState {
  temperature: number                  // 현재 온도 (K)
  pressure: number                     // 현재 압력 (atm)
  containedElements: {                 // 비커 안의 원소들
    elementId: string
    amount: number                     // 몰 수
  }[]
  catalysts: string[]                  // 추가된 촉매들
}

// 실험 결과
export interface ExperimentResult {
  success: boolean                     // 반응 성공 여부
  reactionId?: string                  // 발생한 반응 ID
  producedElements?: {                 // 생성된 물질
    elementId: string
    amount: number
  }[]
  message: string                      // 결과 메시지
  experienceGained: number             // 획득 경험치
  newDiscoveries?: string[]            // 새로 발견한 원소 ID 목록
  visualEffect?: string                // 시각 효과
}

// 플레이어 진행 상태
export interface PlayerProgress {
  level: number                        // 현재 레벨
  experience: number                   // 현재 경험치
  experienceToNextLevel: number        // 다음 레벨까지 필요 경험치
  discoveredElements: string[]         // 발견한 원소 ID 목록
  completedReactions: string[]         // 완료한 반응 ID 목록
  title: string                        // 현재 칭호
  researchPoints: number               // 연구 포인트 (업그레이드용)
}

// 업그레이드 가능한 장비
export interface LabEquipment {
  id: string
  name: string
  description: string
  level: number
  maxLevel: number
  upgradeCost: number
  effect: {
    type: 'temperature-range' | 'pressure-range' | 'catalyst-efficiency' | 'experience-boost'
    value: number
  }
}
