'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'

const IntroScreen = dynamic(() => import('@/components/IntroScreen/IntroScreen'), { ssr: false })

export default function HomePage() {
  const [introDone, setIntroDone] = useState(false)

  return (
    <>
      {/* Preload các ảnh CDN quan trọng nhất */}
      <link rel="preload" as="image" href="https://cdn.jogumancdn.com/images/common/footer_logo.png" />

      {!introDone && <IntroScreen onEnterComplete={() => setIntroDone(true)} />}

      <main className={`transition-opacity duration-700 ${introDone ? 'opacity-100' : 'opacity-0'}`}>
        <h1 className="font-display text-4xl text-text-dark p-8">Welcome to Joguman</h1>
      </main>
    </>
  )
}
