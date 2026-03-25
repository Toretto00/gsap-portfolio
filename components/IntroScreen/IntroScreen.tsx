/* eslint-disable @next/next/no-img-element */
// components/IntroScreen/IntroScreen.tsx
'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { useIntroAnimation } from '@/hooks/useIntroAnimation'
import { useTranslations } from 'next-intl'

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import('lottie-react'), { ssr: false })

const CDN = 'https://cdn.jogumancdn.com'

type IntroState = 'ready' | 'open' | 'clean' | 'reopen' | 'finish'

interface IntroScreenProps {
  onEnterComplete: () => void
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type LottieData = any | null

interface DoorAnimations {
  open: LottieData
  clean: LottieData
  reopen: LottieData
  finish: LottieData
  click: LottieData
}

const DOOR_SEQUENCE: Exclude<IntroState, 'ready'>[] = ['open', 'clean', 'reopen', 'finish']

export default function IntroScreen({ onEnterComplete }: IntroScreenProps) {
  const [introState, setIntroState] = useState<IntroState>('ready')
  const [animations, setAnimations] = useState<DoorAnimations>({
    open: null,
    clean: null,
    reopen: null,
    finish: null,
    click: null,
  })

  const { introRef, handleExit } = useIntroAnimation({ onEnterComplete })
  const t = useTranslations('IntroScreen')

  // Preload all animation JSONs via Next.js proxy to bypass CORS
  useEffect(() => {
    Promise.all([
      fetch(`/api/cdn/lottie/common/intro_sequence_open.json?v=2`).then((res) => res.json()),
      fetch(`/api/cdn/lottie/common/intro_sequence_clean.json?v=2`).then((res) => res.json()),
      fetch(`/api/cdn/lottie/common/intro_sequence_reopen.json?v=2`).then((res) => res.json()),
      fetch(`/api/cdn/lottie/common/intro_sequence_finish.json?v=2`).then((res) => res.json()),
      fetch(`/api/cdn/lottie/common/intro_sequence_click.json?v=2`).then((res) => res.json()),
    ])
      .then(([open, clean, reopen, finish, click]) => {
        setAnimations({ open, clean, reopen, finish, click })
      })
      .catch((err) => console.error('Error loading lottie json', err))
  }, [])

  const isAnimating = DOOR_SEQUENCE.includes(introState as Exclude<IntroState, 'ready'>)
  const isStaticDoor = introState === 'ready'

  const handleClickDoorbell = () => {
    if (introState === 'ready' && animations.open) {
      setIntroState('open')
    }
  }

  const handleSequenceComplete = (current: IntroState) => {
    switch (current) {
      case 'open':
        setIntroState('clean')
        break
      case 'clean':
        setIntroState('reopen')
        break
      case 'reopen':
        setIntroState('finish')
        break
      case 'finish':
        handleExit()
        break
      default:
        break
    }
  }

  return (
    <div
      ref={introRef}
      id="siteIntro"
      className="fixed inset-0 z-999 overflow-hidden bg-[#fffaf0] select-none will-change-transform"
    >
      {/* .intro_top */}
      <div className="relative pointer-events-none h-[67.9dvh] z-9" />

      {/* .intro_bottom — floor SVG + positioning anchor for .intro-sequence */}
      <div
        className="absolute pointer-events-none top-1/2 -left-0.75 right-0 -translate-y-1/2 w-[calc(100%+6px)] mt-[42.11dvh] h-[50dvh] bg-no-repeat bg-position-[calc(50%+102px)_top] bg-size-[4708px_1555px]"
        style={{ backgroundImage: `url(${CDN}/images/common/intro_bottom_pc.svg)` }}
      >
        {/* .intro-sequence.door-motion */}
        <div className="absolute -top-110.25 left-1/2 -translate-x-1/2 w-125 h-150 z-10">
          {/* Static Door — ready */}
          {isStaticDoor && (
            <img
              src={`${CDN}/images/common/intro_open_firstcut.png`}
              alt="Joguman Door"
              className="w-full h-auto block"
            />
          )}

          {/* ── Sequence Phase: open ── */}
          {introState === 'open' && animations.open && (
            <Lottie
              animationData={animations.open}
              loop={false}
              autoplay
              onComplete={() => handleSequenceComplete('open')}
              className="w-full h-full block"
            />
          )}

          {/* ── Sequence Phase: clean ── */}
          {introState === 'clean' && animations.clean && (
            <Lottie
              animationData={animations.clean}
              loop={10}
              autoplay
              onComplete={() => handleSequenceComplete('clean')}
              className="w-full h-full block"
            />
          )}

          {/* ── Sequence Phase: reopen ── */}
          {introState === 'reopen' && animations.reopen && (
            <Lottie
              animationData={animations.reopen}
              loop={false}
              autoplay
              onComplete={() => handleSequenceComplete('reopen')}
              className="w-full h-full block"
            />
          )}

          {/* ── Sequence Phase: finish ── */}
          {introState === 'finish' && animations.finish && (
            <Lottie
              animationData={animations.finish}
              loop={false}
              autoplay
              onComplete={() => handleSequenceComplete('finish')}
              className="w-full h-full block"
            />
          )}
        </div>

        {/* .deco-box — sibling of door-motion, anchored to intro_bottom */}
        {(introState === 'ready' || isAnimating) && (
          <div
            className="deco-box absolute -top-28.75 left-1/2 -translate-x-1/2 w-31.5 h-35.75 bg-no-repeat bg-center bg-contain ml-50"
            style={{ backgroundImage: `url(${CDN}/images/common/intro_box.png)` }}
          />
        )}

        {/* .doorbell — sibling of door-motion, anchored to intro_bottom */}
        {(introState === 'ready' || isAnimating) && (
          <div
            className={`doorbell absolute -top-54 left-1/2 -translate-x-1/2 w-13.5 h-18.25 bg-transparent bg-no-repeat bg-center bg-contain ml-38 z-9 ${
              introState === 'ready'
                ? 'pointer-events-auto cursor-pointer hover:scale-110 transition-transform'
                : 'pointer-events-none'
            }`}
            style={{ backgroundImage: `url(${CDN}/images/common/intro_doorbell.png)` }}
            onClick={handleClickDoorbell}
            role="button"
            aria-label={t('doorbellLabel')}
          />
        )}

        {/* .intro-sequence[data-sequence=click] — sibling of door-motion, anchored to intro_bottom */}
        {introState === 'ready' && animations.click && (
          <div
            data-sequence="click"
            className="absolute -top-70 left-1/2 -translate-x-1/2 ml-36.75 pointer-events-none z-11"
          >
            <Lottie animationData={animations.click} loop autoplay />
          </div>
        )}
      </div>
    </div>
  )
}
