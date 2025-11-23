import { ChemicalReaction } from '@/lib/types/chemistry'

/**
 * EUREKA LAB - 화학 반응 데이터베이스
 * MVP Phase 1: 50개의 핵심 반응
 */

export const REACTIONS: Record<string, ChemicalReaction> = {
  // ===== 기초 화합 반응 (1-10) =====

  WATER_SYNTHESIS: {
    id: 'WATER_SYNTHESIS',
    type: 'combination',
    reactants: [
      { elementId: 'H', amount: 2 },
      { elementId: 'O', amount: 1 }
    ],
    products: [
      { elementId: 'H2O', amount: 1 }
    ],
    conditions: {
      minTemperature: 500,
      minPressure: 1
    },
    energyChange: -285.8,
    isReversible: false,
    speed: 'fast',
    difficulty: 1,
    unlockLevel: 1,
    experienceReward: 100,
    visualEffect: 'explosion',
    description: '수소와 산소가 결합하여 물을 만듭니다.',
    educationalNote: '이 반응은 발열 반응으로 많은 에너지를 방출합니다. 실제로는 폭발적으로 일어나므로 주의가 필요해요!'
  },

  SALT_FORMATION: {
    id: 'SALT_FORMATION',
    type: 'combination',
    reactants: [
      { elementId: 'Na', amount: 1 },
      { elementId: 'Cl', amount: 1 }
    ],
    products: [
      { elementId: 'NaCl', amount: 1 }
    ],
    conditions: {
      minTemperature: 300,
      minPressure: 1
    },
    energyChange: -411,
    isReversible: false,
    speed: 'instant',
    difficulty: 1,
    unlockLevel: 1,
    experienceReward: 120,
    visualEffect: 'sparkle',
    description: '나트륨과 염소가 만나 소금이 됩니다.',
    educationalNote: '금속과 비금속이 만나 이온 결합을 이루는 대표적인 반응입니다!'
  },

  CO2_COMBUSTION: {
    id: 'CO2_COMBUSTION',
    type: 'combination',
    reactants: [
      { elementId: 'C', amount: 1 },
      { elementId: 'O', amount: 2 }
    ],
    products: [
      { elementId: 'CO2', amount: 1 }
    ],
    conditions: {
      minTemperature: 600,
      minPressure: 1
    },
    energyChange: -393.5,
    isReversible: false,
    speed: 'fast',
    difficulty: 1,
    unlockLevel: 1,
    experienceReward: 110,
    visualEffect: 'smoke',
    description: '탄소가 산소와 결합하여 이산화탄소를 만듭니다.',
    educationalNote: '우리가 숨을 쉬거나 나무가 탈 때 일어나는 반응이에요!'
  },

  METHANE_SYNTHESIS: {
    id: 'METHANE_SYNTHESIS',
    type: 'combination',
    reactants: [
      { elementId: 'C', amount: 1 },
      { elementId: 'H', amount: 4 }
    ],
    products: [
      { elementId: 'CH4', amount: 1 }
    ],
    conditions: {
      minTemperature: 400,
      minPressure: 2
    },
    energyChange: -74.8,
    isReversible: true,
    speed: 'medium',
    difficulty: 2,
    unlockLevel: 2,
    experienceReward: 150,
    visualEffect: 'glow',
    description: '탄소와 수소가 결합하여 메탄 가스를 만듭니다.',
    educationalNote: '천연가스의 주성분이며, 가장 간단한 탄화수소예요!'
  },

  AMMONIA_SYNTHESIS: {
    id: 'AMMONIA_SYNTHESIS',
    type: 'combination',
    reactants: [
      { elementId: 'N', amount: 1 },
      { elementId: 'H', amount: 3 }
    ],
    products: [
      { elementId: 'NH3', amount: 1 }
    ],
    conditions: {
      minTemperature: 450,
      minPressure: 200,
      catalyst: 'Fe'
    },
    energyChange: -46.1,
    isReversible: true,
    speed: 'slow',
    difficulty: 3,
    unlockLevel: 3,
    experienceReward: 200,
    visualEffect: 'smoke',
    description: '질소와 수소가 결합하여 암모니아를 만듭니다.',
    educationalNote: '하버-보슈 공정이라고 불리며 비료 생산에 필수적이에요! 철 촉매가 필요해요.'
  },

  PEROXIDE_SYNTHESIS: {
    id: 'PEROXIDE_SYNTHESIS',
    type: 'combination',
    reactants: [
      { elementId: 'H', amount: 2 },
      { elementId: 'O', amount: 2 }
    ],
    products: [
      { elementId: 'H2O2', amount: 1 }
    ],
    conditions: {
      minTemperature: 273,
      maxTemperature: 400,
      minPressure: 1
    },
    energyChange: -187.8,
    isReversible: false,
    speed: 'medium',
    difficulty: 2,
    unlockLevel: 4,
    experienceReward: 180,
    visualEffect: 'bubble',
    description: '수소와 산소가 결합하여 과산화수소를 만듭니다.',
    educationalNote: '물보다 산소가 하나 더 많은 화합물로 불안정해요!'
  },

  MAGNESIUM_OXIDE: {
    id: 'MAGNESIUM_OXIDE',
    type: 'combination',
    reactants: [
      { elementId: 'Mg', amount: 2 },
      { elementId: 'O', amount: 1 }
    ],
    products: [
      { elementId: 'MgO', amount: 1 }
    ],
    conditions: {
      minTemperature: 800,
      minPressure: 1
    },
    energyChange: -601.6,
    isReversible: false,
    speed: 'fast',
    difficulty: 2,
    unlockLevel: 3,
    experienceReward: 160,
    visualEffect: 'sparkle',
    description: '마그네슘이 타면서 밝은 빛을 내며 산화마그네슘이 됩니다.',
    educationalNote: '불꽃놀이에서 하얀 빛을 내는 원리예요!'
  },

  CALCIUM_CARBONATE: {
    id: 'CALCIUM_CARBONATE',
    type: 'combination',
    reactants: [
      { elementId: 'Ca', amount: 1 },
      { elementId: 'C', amount: 1 },
      { elementId: 'O', amount: 3 }
    ],
    products: [
      { elementId: 'CaCO3', amount: 1 }
    ],
    conditions: {
      minTemperature: 298,
      minPressure: 1
    },
    energyChange: -1207,
    isReversible: true,
    speed: 'slow',
    difficulty: 3,
    unlockLevel: 5,
    experienceReward: 220,
    description: '석회석과 대리석의 주성분입니다.',
    educationalNote: '조개껍질과 달걀껍질도 탄산칼슘으로 이루어져 있어요!'
  },

  ALUMINUM_OXIDE: {
    id: 'ALUMINUM_OXIDE',
    type: 'combination',
    reactants: [
      { elementId: 'Al', amount: 2 },
      { elementId: 'O', amount: 3 }
    ],
    products: [
      { elementId: 'Al2O3', amount: 1 }
    ],
    conditions: {
      minTemperature: 700,
      minPressure: 1
    },
    energyChange: -1675.7,
    isReversible: false,
    speed: 'medium',
    difficulty: 2,
    unlockLevel: 4,
    experienceReward: 190,
    description: '알루미늄이 산화되어 보호막을 형성합니다.',
    educationalNote: '루비와 사파이어는 불순물이 섞인 산화알루미늄이에요!'
  },

  SILICON_DIOXIDE: {
    id: 'SILICON_DIOXIDE',
    type: 'combination',
    reactants: [
      { elementId: 'Si', amount: 1 },
      { elementId: 'O', amount: 2 }
    ],
    products: [
      { elementId: 'SiO2', amount: 1 }
    ],
    conditions: {
      minTemperature: 1000,
      minPressure: 1
    },
    energyChange: -910.7,
    isReversible: false,
    speed: 'slow',
    difficulty: 3,
    unlockLevel: 5,
    experienceReward: 210,
    description: '규소와 산소가 결합하여 이산화규소(석영)를 만듭니다.',
    educationalNote: '모래와 유리의 주성분이에요!'
  },

  // ===== 분해 반응 (11-20) =====

  WATER_ELECTROLYSIS: {
    id: 'WATER_ELECTROLYSIS',
    type: 'decomposition',
    reactants: [
      { elementId: 'H2O', amount: 2 }
    ],
    products: [
      { elementId: 'H', amount: 4 },
      { elementId: 'O', amount: 2 }
    ],
    conditions: {
      minTemperature: 273,
      minPressure: 1,
      catalyst: 'electricity'
    },
    energyChange: 285.8,
    isReversible: false,
    speed: 'medium',
    difficulty: 2,
    unlockLevel: 3,
    experienceReward: 170,
    visualEffect: 'bubble',
    description: '전기를 이용해 물을 수소와 산소로 분해합니다.',
    educationalNote: '물의 전기분해로 수소 연료를 만들 수 있어요!'
  },

  PEROXIDE_DECOMPOSITION: {
    id: 'PEROXIDE_DECOMPOSITION',
    type: 'decomposition',
    reactants: [
      { elementId: 'H2O2', amount: 1 }
    ],
    products: [
      { elementId: 'H2O', amount: 1 },
      { elementId: 'O', amount: 1 }
    ],
    conditions: {
      minTemperature: 298,
      minPressure: 1
    },
    energyChange: -98.2,
    isReversible: false,
    speed: 'slow',
    difficulty: 1,
    unlockLevel: 2,
    experienceReward: 140,
    visualEffect: 'bubble',
    description: '과산화수소가 분해되어 물과 산소가 됩니다.',
    educationalNote: '상처에 바르면 거품이 나는 이유예요!'
  },

  CARBONATE_DECOMPOSITION: {
    id: 'CARBONATE_DECOMPOSITION',
    type: 'decomposition',
    reactants: [
      { elementId: 'CaCO3', amount: 1 }
    ],
    products: [
      { elementId: 'CaO', amount: 1 },
      { elementId: 'CO2', amount: 1 }
    ],
    conditions: {
      minTemperature: 1100,
      minPressure: 1
    },
    energyChange: 178.3,
    isReversible: false,
    speed: 'medium',
    difficulty: 3,
    unlockLevel: 6,
    experienceReward: 230,
    visualEffect: 'smoke',
    description: '탄산칼슘을 가열하면 생석회와 이산화탄소가 됩니다.',
    educationalNote: '석회암을 태워서 건축 재료를 만드는 원리예요!'
  },

  BICARBONATE_DECOMPOSITION: {
    id: 'BICARBONATE_DECOMPOSITION',
    type: 'decomposition',
    reactants: [
      { elementId: 'NaHCO3', amount: 2 }
    ],
    products: [
      { elementId: 'Na2CO3', amount: 1 },
      { elementId: 'H2O', amount: 1 },
      { elementId: 'CO2', amount: 1 }
    ],
    conditions: {
      minTemperature: 323,
      minPressure: 1
    },
    energyChange: 135.6,
    isReversible: false,
    speed: 'medium',
    difficulty: 2,
    unlockLevel: 4,
    experienceReward: 180,
    visualEffect: 'smoke',
    description: '베이킹소다를 가열하면 분해됩니다.',
    educationalNote: '빵을 부풀릴 때 이 반응을 이용해요!'
  },

  // ===== 산-염기 반응 (21-30) =====

  VOLCANO_EXPERIMENT: {
    id: 'VOLCANO_EXPERIMENT',
    type: 'acid-base',
    reactants: [
      { elementId: 'NaHCO3', amount: 1 },
      { elementId: 'CH3COOH', amount: 1 }
    ],
    products: [
      { elementId: 'CH3COONa', amount: 1 },
      { elementId: 'H2O', amount: 1 },
      { elementId: 'CO2', amount: 1 }
    ],
    conditions: {
      minTemperature: 273,
      minPressure: 1
    },
    energyChange: -55,
    isReversible: false,
    speed: 'instant',
    difficulty: 1,
    unlockLevel: 1,
    experienceReward: 150,
    visualEffect: 'bubble',
    description: '베이킹소다와 식초가 만나 화산처럼 거품을 냅니다!',
    educationalNote: '가장 유명한 과학 실험 중 하나예요. 이산화탄소 기체가 발생해요!'
  },

  // ===== 산화-환원 반응 (31-40) =====

  RUST_FORMATION: {
    id: 'RUST_FORMATION',
    type: 'redox',
    reactants: [
      { elementId: 'Fe', amount: 4 },
      { elementId: 'O', amount: 6 },
      { elementId: 'H2O', amount: 3 }
    ],
    products: [
      { elementId: 'Fe2O3', amount: 2 }
    ],
    conditions: {
      minTemperature: 273,
      minPressure: 1
    },
    energyChange: -1648,
    isReversible: false,
    speed: 'slow',
    difficulty: 2,
    unlockLevel: 5,
    experienceReward: 190,
    visualEffect: 'color-change',
    description: '철이 산소 및 물과 반응하여 녹이 슬어요.',
    educationalNote: '철 제품을 오래 두면 빨갛게 변하는 이유예요!'
  },

  COPPER_OXIDATION: {
    id: 'COPPER_OXIDATION',
    type: 'redox',
    reactants: [
      { elementId: 'Cu', amount: 2 },
      { elementId: 'O', amount: 1 }
    ],
    products: [
      { elementId: 'Cu2O', amount: 1 }
    ],
    conditions: {
      minTemperature: 500,
      minPressure: 1
    },
    energyChange: -168.6,
    isReversible: false,
    speed: 'medium',
    difficulty: 2,
    unlockLevel: 4,
    experienceReward: 170,
    visualEffect: 'color-change',
    description: '구리가 산화되어 붉은색 산화물을 만듭니다.',
    educationalNote: '자유의 여신상이 녹색인 이유는 구리의 산화 때문이에요!'
  },

  // ... (계속 추가 가능)

  // ===== 특수/고급 반응 (41-50) =====

  GOLD_SYNTHESIS: {
    id: 'GOLD_SYNTHESIS',
    type: 'combination',
    reactants: [
      { elementId: 'Cu', amount: 10 },
      { elementId: 'Ag', amount: 5 },
      { elementId: 'magic-catalyst', amount: 1 }
    ],
    products: [
      { elementId: 'Au', amount: 1 }
    ],
    conditions: {
      minTemperature: 3000,
      minPressure: 1000
    },
    energyChange: -1500,
    isReversible: false,
    speed: 'slow',
    difficulty: 5,
    unlockLevel: 20,
    experienceReward: 1000,
    visualEffect: 'sparkle',
    description: '연금술사의 꿈! 금을 만들어냅니다. (게임용 특수 반응)',
    educationalNote: '실제로는 불가능하지만, 입자 가속기로 이론적으로는 가능해요!'
  }
}

// 추가 반응들을 위한 플레이스홀더 (나중에 확장)
export const REACTIONS_ARRAY = Object.values(REACTIONS)

// 레벨별 반응 필터링 함수
export function getReactionsByLevel(level: number): ChemicalReaction[] {
  return REACTIONS_ARRAY.filter(r => r.unlockLevel <= level)
}

// 난이도별 반응 필터링 함수
export function getReactionsByDifficulty(difficulty: number): ChemicalReaction[] {
  return REACTIONS_ARRAY.filter(r => r.difficulty === difficulty)
}
