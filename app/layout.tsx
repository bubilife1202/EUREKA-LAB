import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'EUREKA LAB - 꼬마 과학자들의 비밀 실험실',
  description: '게임보다 재밌는 과학, 교과서보다 강력한 실험. 아이들이 스스로 탐구하고, 실패하고, 발견하는 몰입형 과학 시뮬레이션 RPG 플랫폼',
  keywords: ['과학교육', '에듀테크', '화학실험', '물리시뮬레이션', '어린이교육', 'STEAM'],
  authors: [{ name: 'EUREKA LAB Team' }],
  openGraph: {
    title: 'EUREKA LAB - 꼬마 과학자들의 비밀 실험실',
    description: '모든 아이는 타고난 과학자입니다',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
