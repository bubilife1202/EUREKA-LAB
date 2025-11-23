import { ChemicalReaction } from '@/lib/types/chemistry'

/**
 * EUREKA LAB - 간단한 2-원소 조합 반응
 * 모든 반응은 정확히 2개의 원소로 구성됩니다
 */

export const REACTIONS: Record<string, ChemicalReaction> = {

  // ===== 기초 반응 (쉬움) =====

  WATER: {
    id: 'WATER',
    type: 'combination',
    reactants: [
      { elementId: 'H', amount: 2 },
      { elementId: 'O', amount: 1 }
    ],
    products: [
      { elementId: 'H2O', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -285.8,
    isReversible: false,
    speed: 'instant',
    difficulty: 1,
    unlockLevel: 1,
    experienceReward: 100,
    visualEffect: 'explosion',
    description: '수소와 산소가 결합하여 물을 만듭니다!'
  },

  SALT: {
    id: 'SALT',
    type: 'combination',
    reactants: [
      { elementId: 'Na', amount: 1 },
      { elementId: 'Cl', amount: 1 }
    ],
    products: [
      { elementId: 'NaCl', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -411,
    isReversible: false,
    speed: 'instant',
    difficulty: 1,
    unlockLevel: 1,
    experienceReward: 100,
    visualEffect: 'sparkle',
    description: '나트륨과 염소가 만나 소금이 됩니다!'
  },

  CO2: {
    id: 'CO2',
    type: 'combination',
    reactants: [
      { elementId: 'C', amount: 1 },
      { elementId: 'O', amount: 2 }
    ],
    products: [
      { elementId: 'CO2', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -393.5,
    isReversible: false,
    speed: 'fast',
    difficulty: 1,
    unlockLevel: 1,
    experienceReward: 100,
    visualEffect: 'smoke',
    description: '탄소가 산소와 결합하여 이산화탄소를 만듭니다!'
  },

  METHANE: {
    id: 'METHANE',
    type: 'combination',
    reactants: [
      { elementId: 'C', amount: 1 },
      { elementId: 'H', amount: 4 }
    ],
    products: [
      { elementId: 'CH4', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -74.8,
    isReversible: false,
    speed: 'medium',
    difficulty: 2,
    unlockLevel: 1,
    experienceReward: 150,
    visualEffect: 'glow',
    description: '탄소와 수소가 결합하여 메탄(천연가스)을 만듭니다!'
  },

  AMMONIA: {
    id: 'AMMONIA',
    type: 'combination',
    reactants: [
      { elementId: 'N', amount: 1 },
      { elementId: 'H', amount: 3 }
    ],
    products: [
      { elementId: 'NH3', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -46.1,
    isReversible: false,
    speed: 'medium',
    difficulty: 2,
    unlockLevel: 1,
    experienceReward: 150,
    visualEffect: 'smoke',
    description: '질소와 수소가 결합하여 암모니아를 만듭니다!'
  },

  // 산화물 반응
  IRON_OXIDE: {
    id: 'IRON_OXIDE',
    type: 'redox',
    reactants: [
      { elementId: 'Fe', amount: 2 },
      { elementId: 'O', amount: 3 }
    ],
    products: [
      { elementId: 'Fe2O3', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -824,
    isReversible: false,
    speed: 'slow',
    difficulty: 2,
    unlockLevel: 1,
    experienceReward: 120,
    visualEffect: 'color-change',
    description: '철이 산소와 반응하여 녹(산화철)이 생깁니다!'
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
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -601.6,
    isReversible: false,
    speed: 'fast',
    difficulty: 2,
    unlockLevel: 1,
    experienceReward: 130,
    visualEffect: 'sparkle',
    description: '마그네슘이 밝은 빛을 내며 타서 산화마그네슘이 됩니다! (불꽃놀이의 원리)'
  },

  CALCIUM_OXIDE: {
    id: 'CALCIUM_OXIDE',
    type: 'combination',
    reactants: [
      { elementId: 'Ca', amount: 2 },
      { elementId: 'O', amount: 1 }
    ],
    products: [
      { elementId: 'CaO', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -635,
    isReversible: false,
    speed: 'medium',
    difficulty: 2,
    unlockLevel: 1,
    experienceReward: 110,
    visualEffect: 'glow',
    description: '칼슘이 산소와 결합하여 생석회(산화칼슘)를 만듭니다!'
  },

  SULFUR_DIOXIDE: {
    id: 'SULFUR_DIOXIDE',
    type: 'combination',
    reactants: [
      { elementId: 'S', amount: 1 },
      { elementId: 'O', amount: 2 }
    ],
    products: [
      { elementId: 'SO2', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -297,
    isReversible: false,
    speed: 'fast',
    difficulty: 2,
    unlockLevel: 1,
    experienceReward: 110,
    visualEffect: 'smoke',
    description: '황이 타면서 이산화황 기체가 생성됩니다!'
  },

  // 더 많은 간단한 화합물들
  HYDROGEN_CHLORIDE: {
    id: 'HYDROGEN_CHLORIDE',
    type: 'combination',
    reactants: [
      { elementId: 'H', amount: 1 },
      { elementId: 'Cl', amount: 1 }
    ],
    products: [
      { elementId: 'HCl', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -92,
    isReversible: false,
    speed: 'instant',
    difficulty: 2,
    unlockLevel: 1,
    experienceReward: 110,
    visualEffect: 'smoke',
    description: '수소와 염소가 결합하여 염화수소(염산)를 만듭니다!'
  },

  SODIUM_OXIDE: {
    id: 'SODIUM_OXIDE',
    type: 'combination',
    reactants: [
      { elementId: 'Na', amount: 2 },
      { elementId: 'O', amount: 1 }
    ],
    products: [
      { elementId: 'Na2O', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -414,
    isReversible: false,
    speed: 'fast',
    difficulty: 2,
    unlockLevel: 1,
    experienceReward: 120,
    visualEffect: 'sparkle',
    description: '나트륨이 산소와 결합하여 산화나트륨을 만듭니다!'
  },

  NITROGEN_OXIDE: {
    id: 'NITROGEN_OXIDE',
    type: 'combination',
    reactants: [
      { elementId: 'N', amount: 1 },
      { elementId: 'O', amount: 1 }
    ],
    products: [
      { elementId: 'NO', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: 90,
    isReversible: false,
    speed: 'medium',
    difficulty: 2,
    unlockLevel: 1,
    experienceReward: 110,
    visualEffect: 'smoke',
    description: '질소와 산소가 결합하여 일산화질소를 만듭니다!'
  },

  CALCIUM_CARBONATE: {
    id: 'CALCIUM_CARBONATE',
    type: 'combination',
    reactants: [
      { elementId: 'Ca', amount: 1 },
      { elementId: 'C', amount: 1 }
    ],
    products: [
      { elementId: 'CaCO3', amount: 1 }
    ],
    conditions: {
      minTemperature: 0,
      minPressure: 0
    },
    energyChange: -1207,
    isReversible: false,
    speed: 'medium',
    difficulty: 3,
    unlockLevel: 1,
    experienceReward: 200,
    visualEffect: 'sparkle',
    description: '칼슘과 탄소가 결합하여 탄산칼슘(석회석, 대리석)을 만듭니다!'
  }
}

// 추가로 필요한 원소들을 elements.ts에 추가해야 합니다
export const REACTIONS_ARRAY = Object.values(REACTIONS)

export function getReactionsByLevel(level: number): ChemicalReaction[] {
  return REACTIONS_ARRAY.filter(r => r.unlockLevel <= level)
}
