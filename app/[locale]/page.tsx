'use client'

import { useState, useLayoutEffect } from 'react'
import { useTranslations } from 'next-intl'
import IntroScreen from '@/components/IntroScreen/IntroScreen'

const SESSION_KEY = 'hasSeenIntro'

export default function HomePage() {
  const [introDone, setIntroDone] = useState(false)
  const t = useTranslations('HomePage')

  useLayoutEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === 'true') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIntroDone(true)
    }
  }, [])

  const handleIntroDone = () => {
    sessionStorage.setItem(SESSION_KEY, 'true')
    setIntroDone(true)
  }

  return (
    <>
      <link rel="preload" as="image" href="https://cdn.jogumancdn.com/images/common/footer_logo.png" />

      {!introDone && <IntroScreen onEnterComplete={handleIntroDone} />}

      <main
        suppressHydrationWarning
        className={`transition-opacity duration-700 ${introDone ? 'opacity-100' : 'opacity-0'}`}
      >
        <h1 className="font-display text-4xl text-text-dark p-8">{t('welcome')}</h1>
      </main>
    </>
  )
}
