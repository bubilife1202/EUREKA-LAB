# ⚗️ EUREKA LAB (유레카 랩)

> **꼬마 과학자들의 비밀 실험실**
> "Every Child is a Born Scientist." - Carl Sagan

게임보다 재밌는 과학, 교과서보다 강력한 실험. 아이들이 스스로 탐구하고, 실패하고, 발견하는 **몰입형 과학 시뮬레이션 RPG 플랫폼**입니다.

## 🎯 프로젝트 비전

현재의 초등/중등 과학 교육은 지나치게 '암기'와 '문제 풀이'에 치중되어 있습니다. EUREKA LAB은 아이들이 가상 공간에서 마음껏 실험하고 사고 칠 수 있는 환경을 제공합니다. 폭발해도 안전하고, 섞어도 위험하지 않은 디지털 실험실에서 아이들은 '지식'이 아닌 '지혜'를 배웁니다.

## ✨ 핵심 가치

- **Failure-Friendly**: 실패는 감점이 아니라, 데이터 수집의 과정
- **Interactive**: 텍스트를 읽는 것이 아니라, 현상을 조작하고 관찰
- **Gamification**: 즉각적인 보상과 피드백으로 내적 동기 부여 강화

## 🧪 MVP Phase 1: "원소의 주방" (Chemistry Module)

### 구현된 기능

1. **30개의 기본 원소 및 화합물**
   - 수소(H), 산소(O), 탄소(C) 등 교육적으로 중요한 원소들
   - 물(H₂O), 소금(NaCl), 이산화탄소(CO₂) 등 일상의 화합물

2. **15개 이상의 화학 반응**
   - 물의 생성 (H + O → H₂O)
   - 소금 형성 (Na + Cl → NaCl)
   - 화산 실험 (베이킹소다 + 식초)
   - 물의 전기분해, 녹 생성 등

3. **인터랙티브 실험실**
   - 원소 인벤토리: 발견한 원소를 클릭하여 추가
   - 실험 비커: 실시간 시각화 (온도에 따른 상태 변화, 기포 효과)
   - 조절 패널: 온도(0-3000K), 압력(0.1-200atm) 조절
   - 결과 표시: 성공/실패 피드백 및 새로운 발견 알림

4. **게임화 시스템**
   - 레벨 및 경험치 시스템
   - 칭호 부여 (견습 연구원 → 주임 연구원 → 수석 박사 → 노벨상 후보)
   - 원소 발견 및 반응 완료 추적

## 🚀 시작하기

### 필요 사항

- Node.js 18+
- npm 또는 yarn

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 브라우저에서 열기
# http://localhost:3000
```

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 📁 프로젝트 구조

```
EUREKA-LAB/
├── app/                      # Next.js App Router
│   ├── page.tsx             # 랜딩 페이지
│   ├── lab/                 # 실험실 페이지
│   │   └── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/              # React 컴포넌트
│   ├── lab/
│   │   ├── ElementInventory.tsx
│   │   ├── Beaker.tsx
│   │   ├── ControlPanel.tsx
│   │   ├── ResultDisplay.tsx
│   │   └── PlayerStats.tsx
│   └── ui/
├── lib/                     # 핵심 로직 및 데이터
│   ├── types/
│   │   └── chemistry.ts     # 타입 정의
│   ├── data/
│   │   ├── elements.ts      # 원소 데이터 (30개)
│   │   └── reactions.ts     # 반응 데이터 (15+개)
│   └── utils/
│       └── chemistryEngine.ts  # 화학 반응 엔진
└── public/                  # 정적 파일
    ├── images/
    └── sounds/
```

## 🎮 사용 방법

1. **랜딩 페이지**에서 "🔬 실험실 입장하기" 클릭
2. **왼쪽 인벤토리**에서 원소를 클릭하여 비커에 추가
3. **조절 패널**에서 온도와 압력을 조절
4. **"⚗️ 실험 시작!"** 버튼 클릭하여 반응 확인
5. 성공하면 경험치 획득 및 새로운 원소 발견!

### 추천 실험

- **첫 번째 실험**: H + H + O → H₂O (온도 500K 이상)
- **화산 만들기**: NaHCO₃ + CH₃COOH (상온에서 가능)
- **소금 만들기**: Na + Cl (온도 300K 이상)

## 🛠️ 기술 스택

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter, Space Grotesk (Google Fonts)
- **Deployment**: Vercel (권장)

## 📊 향후 계획

### Phase 2 (물리 모듈 추가)
- 뉴턴의 놀이터: 도르래, 빗면, 기어를 활용한 골드버그 장치
- Matter.js를 활용한 2D 물리 시뮬레이션

### Phase 3 (생물 모듈 추가)
- 생명의 정원: 가상 생태계 조성 및 환경 변수 조절
- 광합성, 먹이 사슬, 유전 법칙 시뮬레이션

### Phase 4 (플랫폼화)
- 유저 생성 콘텐츠 (User Created Lab)
- 선생님용 대시보드 (학생 진행도 추적)
- 실물 과학 키트 연동 (O2O)

## 🎓 교육적 근거

- **구성주의** (Piaget): 학습자가 스스로 지식을 구성
- **STEAM 교육**: 과학, 기술, 공학, 예술, 수학의 융합
- **한국 교육과정**: KICE 성취 기준 연계
- **국제 표준**: NGSS (Next Generation Science Standards) 준수

## 👥 타겟 오디언스

- **메인**: 초등학교 3학년 ~ 중학교 2학년 (10-14세)
- **서브**: 학부모, 일선 교사

## 📝 라이선스

MIT License

## 🤝 기여하기

이 프로젝트는 현재 MVP 개발 단계입니다. 기여를 환영합니다!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

프로젝트 관련 문의: [이메일 주소]

---

**"과학은 지식이 아니라 생각하는 방법이다."**

© 2024 EUREKA LAB. Every Child is a Born Scientist.
