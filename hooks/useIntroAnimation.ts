// hooks/useIntroAnimation.ts
'use client'

import { useRef, useCallback } from 'react'
import { gsap } from 'gsap'

interface UseIntroAnimationProps {
  onEnterComplete: () => void
}

export function useIntroAnimation({ onEnterComplete }: UseIntroAnimationProps) {
  const introRef = useRef<HTMLDivElement>(null)

  const handleExit = useCallback(() => {
    if (!introRef.current) return onEnterComplete()

    gsap
      .timeline({ onComplete: onEnterComplete })
      .to(introRef.current, {
        scale: 1.5,
        duration: 0.7,
        ease: 'power2.in',
        transformOrigin: 'center 40%',
      })
      .to(introRef.current, { opacity: 0, scale: 1.8, duration: 0.5, ease: 'power1.out' }, '-=0.2')
  }, [onEnterComplete])

  return { introRef, handleExit }
}
