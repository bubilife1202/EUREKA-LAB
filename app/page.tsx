import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-900 via-purple-900 to-indigo-900 text-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center space-y-8">
          {/* Logo/Title */}
          <div className="space-y-4">
            <h1 className="text-7xl font-display font-bold tracking-tight animate-float">
              ⚗️ EUREKA LAB
            </h1>
            <p className="text-2xl text-blue-200 font-semibold">
              꼬마 과학자들의 비밀 실험실
            </p>
          </div>

          {/* Tagline */}
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-xl text-blue-100">
              "Every Child is a Born Scientist."
            </p>
            <p className="text-lg text-blue-200">
              게임보다 재밌는 과학, 교과서보다 강력한 실험
            </p>
          </div>

          {/* CTA Button */}
          <div className="pt-8">
            <Link href="/lab">
              <button className="group relative px-12 py-6 text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 hover:scale-110 animate-glow">
                <span className="relative z-10">🔬 실험실 입장하기</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 pt-16 max-w-6xl mx-auto">
            {/* Chemistry */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:border-science-chemistry transition-all duration-300 hover:scale-105">
              <div className="text-6xl mb-4">🧪</div>
              <h3 className="text-2xl font-bold mb-3 text-science-chemistry">원소의 주방</h3>
              <p className="text-blue-100">
                118개의 원소를 조합하고 온도와 압력을 조절하여 놀라운 화학 반응을 일으켜보세요!
              </p>
            </div>

            {/* Physics */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:border-science-physics transition-all duration-300 hover:scale-105">
              <div className="text-6xl mb-4">⚙️</div>
              <h3 className="text-2xl font-bold mb-3 text-science-physics">뉴턴의 놀이터</h3>
              <p className="text-blue-100">
                도르래, 빗면, 기어를 활용한 골드버그 장치를 만들고 물리 법칙을 발견하세요!
              </p>
            </div>

            {/* Biology */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:border-science-biology transition-all duration-300 hover:scale-105">
              <div className="text-6xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold mb-3 text-science-biology">생명의 정원</h3>
              <p className="text-blue-100">
                가상 생태계를 조성하고 환경을 조절하여 생명의 신비를 탐구하세요!
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="pt-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">왜 EUREKA LAB인가?</h2>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="space-y-2">
                <div className="text-3xl">✅</div>
                <h4 className="font-bold text-lg">Failure-Friendly</h4>
                <p className="text-sm text-blue-200">
                  실패는 감점이 아니라 데이터 수집의 과정입니다
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl">🎮</div>
                <h4 className="font-bold text-lg">Interactive</h4>
                <p className="text-sm text-blue-200">
                  텍스트를 읽는 것이 아니라 현상을 조작하고 관찰합니다
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl">🏆</div>
                <h4 className="font-bold text-lg">Gamification</h4>
                <p className="text-sm text-blue-200">
                  즉각적인 보상과 피드백으로 내적 동기를 강화합니다
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-blue-200">
          <p className="text-sm">
            "과학은 지식이 아니라 생각하는 방법이다."
          </p>
          <p className="text-xs mt-2 opacity-60">
            © 2024 EUREKA LAB. Every Child is a Born Scientist.
          </p>
        </div>
      </footer>
    </main>
  )
}
