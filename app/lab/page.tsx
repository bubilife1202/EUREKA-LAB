'use client'

import { useState, useEffect } from 'react'
import { ExperimentState, PlayerProgress, ExperimentResult } from '@/lib/types/chemistry'
import { ELEMENTS, INITIAL_ELEMENTS } from '@/lib/data/elements'
import { ChemistryEngine } from '@/lib/utils/chemistryEngine'
import ElementInventory from '@/components/lab/ElementInventory'
import Beaker from '@/components/lab/Beaker'
import ControlPanel from '@/components/lab/ControlPanel'
import ResultDisplay from '@/components/lab/ResultDisplay'
import PlayerStats from '@/components/lab/PlayerStats'

export default function LabPage() {
  // 플레이어 진행 상태
  const [playerProgress, setPlayerProgress] = useState<PlayerProgress>({
    level: 1,
    experience: 0,
    experienceToNextLevel: 100,
    discoveredElements: INITIAL_ELEMENTS.map(e => e.id),
    completedReactions: [],
    title: '견습 연구원',
    researchPoints: 0
  })

  // 실험 상태
  const [experimentState, setExperimentState] = useState<ExperimentState>({
    temperature: 298, // 25°C in Kelvin
    pressure: 1, // 1 atm
    containedElements: [],
    catalysts: []
  })

  // 실험 결과
  const [lastResult, setLastResult] = useState<ExperimentResult | null>(null)

  // 원소를 비커에 추가
  const addElementToBeaker = (elementId: string) => {
    setExperimentState(prev => {
      const existing = prev.containedElements.find(e => e.elementId === elementId)

      if (existing) {
        // 이미 있으면 양을 증가
        return {
          ...prev,
          containedElements: prev.containedElements.map(e =>
            e.elementId === elementId
              ? { ...e, amount: e.amount + 1 }
              : e
          )
        }
      } else {
        // 없으면 새로 추가
        return {
          ...prev,
          containedElements: [...prev.containedElements, { elementId, amount: 1 }]
        }
      }
    })
  }

  // 비커 비우기
  const clearBeaker = () => {
    setExperimentState(prev => ({
      ...prev,
      containedElements: []
    }))
    setLastResult(null)
  }

  // 온도 조절
  const setTemperature = (temp: number) => {
    setExperimentState(prev => ({
      ...prev,
      temperature: temp
    }))
  }

  // 압력 조절
  const setPressure = (pressure: number) => {
    setExperimentState(prev => ({
      ...prev,
      pressure: pressure
    }))
  }

  // 실험 수행
  const performExperiment = () => {
    const result = ChemistryEngine.performExperiment(
      experimentState,
      playerProgress.level,
      playerProgress.discoveredElements
    )

    setLastResult(result)

    if (result.success) {
      // 반응물 제거 및 생성물 추가
      const reactionData = result.reactionId
        ? Object.values(require('@/lib/data/reactions').REACTIONS).find(
            (r: any) => r.id === result.reactionId
          )
        : null

      if (reactionData && result.producedElements) {
        // 반응물 제거
        let updatedElements = [...experimentState.containedElements]

        for (const reactant of (reactionData as any).reactants) {
          const index = updatedElements.findIndex(e => e.elementId === reactant.elementId)
          if (index !== -1) {
            updatedElements[index] = {
              ...updatedElements[index],
              amount: updatedElements[index].amount - reactant.amount
            }

            // 양이 0 이하면 제거
            if (updatedElements[index].amount <= 0) {
              updatedElements = updatedElements.filter((_, i) => i !== index)
            }
          }
        }

        // 생성물 추가
        for (const product of result.producedElements) {
          const existing = updatedElements.find(e => e.elementId === product.elementId)
          if (existing) {
            existing.amount += product.amount
          } else {
            updatedElements.push(product)
          }
        }

        setExperimentState(prev => ({
          ...prev,
          containedElements: updatedElements
        }))
      }

      // 경험치 및 발견 업데이트
      setPlayerProgress(prev => {
        const newExp = prev.experience + result.experienceGained
        const newLevel = ChemistryEngine.calculateLevel(newExp)
        const newDiscovered = result.newDiscoveries
          ? [...new Set([...prev.discoveredElements, ...result.newDiscoveries])]
          : prev.discoveredElements
        const newCompleted = result.reactionId && !prev.completedReactions.includes(result.reactionId)
          ? [...prev.completedReactions, result.reactionId]
          : prev.completedReactions

        return {
          ...prev,
          experience: newExp,
          level: newLevel,
          experienceToNextLevel: ChemistryEngine.getExperienceForNextLevel(newLevel),
          discoveredElements: newDiscovered,
          completedReactions: newCompleted,
          title: ChemistryEngine.getTitle(newLevel)
        }
      })
    } else {
      // 실패해도 약간의 경험치
      setPlayerProgress(prev => ({
        ...prev,
        experience: prev.experience + result.experienceGained
      }))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* 헤더 */}
      <header className="bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-display font-bold text-white">⚗️ EUREKA LAB</h1>
            <p className="text-sm text-blue-200">원소의 주방 - Chemistry Module</p>
          </div>
          <PlayerStats progress={playerProgress} />
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* 왼쪽: 원소 인벤토리 */}
          <div className="lg:col-span-1">
            <ElementInventory
              discoveredElements={playerProgress.discoveredElements}
              onElementClick={addElementToBeaker}
            />
          </div>

          {/* 중앙: 실험 공간 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 실험 결과 표시 */}
            {lastResult && <ResultDisplay result={lastResult} />}

            {/* 비커 */}
            <Beaker
              state={experimentState}
              onClear={clearBeaker}
              onExperiment={performExperiment}
            />

            {/* 조절 패널 */}
            <ControlPanel
              temperature={experimentState.temperature}
              pressure={experimentState.pressure}
              onTemperatureChange={setTemperature}
              onPressureChange={setPressure}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
