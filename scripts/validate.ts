#!/usr/bin/env tsx

/**
 * EUREKA LAB 데이터 검증 스크립트
 * 모든 원소와 반응 데이터가 올바른지 확인합니다
 */

import { ELEMENTS, ELEMENTS_ARRAY, INITIAL_ELEMENTS } from '../lib/data/elements'
import { REACTIONS, REACTIONS_ARRAY } from '../lib/data/reactions'

let totalTests = 0
let passedTests = 0
let failedTests = 0

function test(name: string, condition: boolean, message?: string) {
  totalTests++
  if (condition) {
    passedTests++
    console.log(`✅ ${name}`)
  } else {
    failedTests++
    console.log(`❌ ${name}`)
    if (message) console.log(`   ${message}`)
  }
}

console.log('🔍 EUREKA LAB 데이터 검증 시작...\n')

// ===== Section 1: 원소 데이터 검증 =====
console.log('📦 원소 데이터 검증\n')

test('원소 개수가 30개 이상인가?', ELEMENTS_ARRAY.length >= 30, `현재: ${ELEMENTS_ARRAY.length}개`)

test('초기 발견 가능한 원소가 10개인가?', INITIAL_ELEMENTS.length === 10, `현재: ${INITIAL_ELEMENTS.length}개`)

// 필수 원소 확인
const requiredElements = ['H', 'O', 'C', 'N', 'Na', 'Cl', 'Fe', 'Mg', 'Ca', 'S']
requiredElements.forEach(id => {
  test(`원소 ${id}가 존재하는가?`, !!ELEMENTS[id])
})

// 필수 화합물 확인
const requiredCompounds = ['H2O', 'NaCl', 'CO2', 'CH4', 'NH3']
requiredCompounds.forEach(id => {
  test(`화합물 ${id}가 존재하는가?`, !!ELEMENTS[id])
})

// 반응 생성물 확인
const reactionProducts = ['Fe2O3', 'MgO', 'CaO', 'SO2', 'HCl', 'Na2O', 'NO', 'CaCO3']
reactionProducts.forEach(id => {
  test(`반응 생성물 ${id}가 존재하는가?`, !!ELEMENTS[id])
})

// 원소 데이터 무결성 검증
ELEMENTS_ARRAY.forEach(element => {
  test(`${element.id}: id가 존재하는가?`, !!element.id)
  test(`${element.id}: symbol이 존재하는가?`, !!element.symbol)
  test(`${element.id}: 한글 이름이 존재하는가?`, !!element.name)
  test(`${element.id}: 영문 이름이 존재하는가?`, !!element.nameEn)
  test(`${element.id}: 원자량이 양수인가?`, element.atomicMass > 0)
  test(`${element.id}: 아이콘이 존재하는가?`, !!element.icon)
  test(`${element.id}: 색상이 존재하는가?`, !!element.color)
  test(`${element.id}: 설명이 존재하는가?`, !!element.description)
})

// ===== Section 2: 반응 데이터 검증 =====
console.log('\n⚗️ 반응 데이터 검증\n')

test('반응 개수가 13개 이상인가?', REACTIONS_ARRAY.length >= 13, `현재: ${REACTIONS_ARRAY.length}개`)

// 필수 반응 확인
const requiredReactions = ['WATER', 'SALT', 'CO2', 'METHANE', 'AMMONIA', 'IRON_OXIDE']
requiredReactions.forEach(id => {
  test(`반응 ${id}가 존재하는가?`, !!REACTIONS[id])
})

// 반응 데이터 무결성 검증
REACTIONS_ARRAY.forEach(reaction => {
  test(`${reaction.id}: 반응물이 정확히 2개인가?`, reaction.reactants.length === 2, `현재: ${reaction.reactants.length}개`)

  test(`${reaction.id}: 생성물이 최소 1개인가?`, reaction.products.length >= 1)

  // 반응물의 원소가 존재하는지 확인
  reaction.reactants.forEach(reactant => {
    test(`${reaction.id}: 반응물 ${reactant.elementId}가 정의되어 있는가?`, !!ELEMENTS[reactant.elementId])
  })

  // 생성물의 원소가 존재하는지 확인
  reaction.products.forEach(product => {
    test(`${reaction.id}: 생성물 ${product.elementId}가 정의되어 있는가?`, !!ELEMENTS[product.elementId])
  })

  test(`${reaction.id}: 설명이 존재하는가?`, !!reaction.description)
  test(`${reaction.id}: 경험치 보상이 양수인가?`, reaction.experienceReward > 0)
  test(`${reaction.id}: 난이도가 1-5 사이인가?`, reaction.difficulty >= 1 && reaction.difficulty <= 5)
})

// ===== Section 3: 주요 반응 테스트 =====
console.log('\n🧪 주요 반응 로직 테스트\n')

function testReaction(name: string, elem1: string, elem2: string, expectedProduct: string) {
  const reaction = REACTIONS_ARRAY.find(r => {
    if (r.reactants.length !== 2) return false
    const reactantIds = r.reactants.map(r => r.elementId).sort()
    const testIds = [elem1, elem2].sort()
    return reactantIds[0] === testIds[0] && reactantIds[1] === testIds[1]
  })

  test(`${name}: ${elem1} + ${elem2} → ${expectedProduct} 반응이 존재하는가?`, !!reaction)

  if (reaction) {
    const hasProduct = reaction.products.some(p => p.elementId === expectedProduct)
    test(`${name}: 생성물이 ${expectedProduct}인가?`, hasProduct, `실제: ${reaction.products.map(p => p.elementId).join(', ')}`)
  }
}

testReaction('물 생성', 'H', 'O', 'H2O')
testReaction('소금 생성', 'Na', 'Cl', 'NaCl')
testReaction('이산화탄소 생성', 'C', 'O', 'CO2')
testReaction('녹 생성', 'Fe', 'O', 'Fe2O3')
testReaction('산화마그네슘 생성', 'Mg', 'O', 'MgO')

// ===== 결과 출력 =====
console.log('\n' + '='.repeat(50))
console.log(`\n총 테스트: ${totalTests}개`)
console.log(`통과: ${passedTests}개 ✅`)
console.log(`실패: ${failedTests}개 ❌`)
console.log(`성공률: ${((passedTests / totalTests) * 100).toFixed(1)}%`)

if (failedTests === 0) {
  console.log('\n🎉 모든 테스트 통과! 프로젝트가 올바르게 구성되었습니다.')
  process.exit(0)
} else {
  console.log('\n⚠️  일부 테스트 실패. 위의 오류를 확인하세요.')
  process.exit(1)
}
