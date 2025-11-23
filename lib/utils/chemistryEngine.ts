import { ExperimentState, ExperimentResult, ChemicalReaction } from '@/lib/types/chemistry'
import { REACTIONS } from '@/lib/data/reactions'
import { ELEMENTS } from '@/lib/data/elements'

/**
 * EUREKA LAB - 화학 반응 엔진
 * 실험 상태를 분석하고 가능한 반응을 찾아 실행합니다
 */

export class ChemistryEngine {
  /**
   * 현재 실험 상태에서 가능한 반응을 모두 찾습니다
   */
  static findPossibleReactions(
    state: ExperimentState,
    playerLevel: number
  ): ChemicalReaction[] {
    const possibleReactions: ChemicalReaction[] = []

    for (const reaction of Object.values(REACTIONS)) {
      // 레벨 체크
      if (reaction.unlockLevel > playerLevel) {
        continue
      }

      // 반응물이 충분한지 체크
      if (!this.hasEnoughReactants(state, reaction)) {
        continue
      }

      // 온도/압력 조건 체크
      if (!this.meetsConditions(state, reaction)) {
        continue
      }

      possibleReactions.push(reaction)
    }

    return possibleReactions
  }

  /**
   * 반응물이 충분히 있는지 확인
   */
  private static hasEnoughReactants(
    state: ExperimentState,
    reaction: ChemicalReaction
  ): boolean {
    for (const reactant of reaction.reactants) {
      const available = state.containedElements.find(
        e => e.elementId === reactant.elementId
      )

      if (!available || available.amount < reactant.amount) {
        return false
      }
    }
    return true
  }

  /**
   * 온도/압력 조건을 만족하는지 확인
   */
  private static meetsConditions(
    state: ExperimentState,
    reaction: ChemicalReaction
  ): boolean {
    const { temperature, pressure, catalysts } = state
    const { conditions } = reaction

    // 온도 체크
    if (temperature < conditions.minTemperature) {
      return false
    }
    if (conditions.maxTemperature && temperature > conditions.maxTemperature) {
      return false
    }

    // 압력 체크
    if (pressure < conditions.minPressure) {
      return false
    }
    if (conditions.maxPressure && pressure > conditions.maxPressure) {
      return false
    }

    // 촉매 체크
    if (conditions.catalyst && !catalysts.includes(conditions.catalyst)) {
      return false
    }

    return true
  }

  /**
   * 실험을 실행하고 결과를 반환합니다
   */
  static performExperiment(
    state: ExperimentState,
    playerLevel: number,
    discoveredElements: string[]
  ): ExperimentResult {
    const possibleReactions = this.findPossibleReactions(state, playerLevel)

    // 반응이 없는 경우
    if (possibleReactions.length === 0) {
      return {
        success: false,
        message: this.generateFailureMessage(state),
        experienceGained: 10, // 실패해도 약간의 경험치
        newDiscoveries: []
      }
    }

    // 첫 번째 가능한 반응을 실행 (나중에 우선순위 로직 추가 가능)
    const reaction = possibleReactions[0]

    // 반응물 소비 및 생성물 생성
    const producedElements = reaction.products.map(p => ({
      elementId: p.elementId,
      amount: p.amount
    }))

    // 새로 발견한 원소 확인
    const newDiscoveries = producedElements
      .filter(p => !discoveredElements.includes(p.elementId))
      .map(p => p.elementId)

    return {
      success: true,
      reactionId: reaction.id,
      producedElements,
      message: this.generateSuccessMessage(reaction),
      experienceGained: reaction.experienceReward,
      newDiscoveries,
      visualEffect: reaction.visualEffect
    }
  }

  /**
   * 성공 메시지 생성
   */
  private static generateSuccessMessage(reaction: ChemicalReaction): string {
    const messages = [
      `🎉 성공! ${reaction.description}`,
      `✨ 멋져요! ${reaction.description}`,
      `🔬 대단해요! ${reaction.description}`,
      `⚗️ 훌륭합니다! ${reaction.description}`,
      `🌟 완벽해요! ${reaction.description}`
    ]
    return messages[Math.floor(Math.random() * messages.length)]
  }

  /**
   * 실패 메시지 생성
   */
  private static generateFailureMessage(state: ExperimentState): string {
    const { temperature, pressure, containedElements } = state

    if (containedElements.length === 0) {
      return '❌ 비커가 비어있어요! 원소를 추가해보세요.'
    }

    if (containedElements.length === 1) {
      return '🤔 원소가 하나밖에 없네요. 다른 원소와 섞어보세요!'
    }

    if (temperature < 300) {
      return '🧊 온도가 너무 낮아요. 온도를 올려보세요!'
    }

    if (temperature > 2000) {
      return '🔥 온도가 너무 높아요! 온도를 낮춰보세요.'
    }

    if (pressure < 1) {
      return '💨 압력이 너무 낮아요. 압력을 올려보세요!'
    }

    const messages = [
      '🧪 반응이 일어나지 않았어요. 조건을 바꿔보세요!',
      '🔍 이 조합은 아직 발견하지 못했어요. 계속 실험해보세요!',
      '💡 온도나 압력을 조절해보면 어떨까요?',
      '🌡️ 실험 조건을 다시 확인해보세요!',
      '⚗️ 아직 올바른 조합을 찾지 못했어요. 포기하지 마세요!'
    ]

    return messages[Math.floor(Math.random() * messages.length)]
  }

  /**
   * 원소의 현재 상태(고체/액체/기체) 계산
   */
  static getElementState(elementId: string, temperature: number): string {
    const element = ELEMENTS[elementId]
    if (!element) return 'unknown'

    if (temperature < element.meltingPoint) {
      return 'solid'
    } else if (temperature < element.boilingPoint) {
      return 'liquid'
    } else {
      return 'gas'
    }
  }

  /**
   * 레벨업에 필요한 경험치 계산
   */
  static getExperienceForNextLevel(currentLevel: number): number {
    return Math.floor(100 * Math.pow(1.5, currentLevel - 1))
  }

  /**
   * 경험치로부터 레벨 계산
   */
  static calculateLevel(totalExperience: number): number {
    let level = 1
    let expNeeded = 0

    while (expNeeded <= totalExperience) {
      expNeeded += this.getExperienceForNextLevel(level)
      if (expNeeded <= totalExperience) {
        level++
      }
    }

    return level
  }

  /**
   * 칭호 부여
   */
  static getTitle(level: number): string {
    if (level >= 50) return '노벨상 후보'
    if (level >= 31) return '수석 박사'
    if (level >= 11) return '주임 연구원'
    return '견습 연구원'
  }
}
