'use client'

import { useLocale } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'
import { useTransition } from 'react'
import { routing } from '@/i18n/routing'

type Locale = (typeof routing.locales)[number]

export default function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  const switchLocale = (newLocale: Locale) => {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale })
    })
  }

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => switchLocale('en' as Locale)}
        disabled={locale === 'en' || isPending}
        className={`px-3 py-1 rounded text-sm font-medium transition-all duration-200 ${
          locale === 'en'
            ? 'bg-gray-800 text-white cursor-default'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer'
        } disabled:opacity-50`}
        aria-label="Switch to English"
      >
        EN
      </button>
      <span className="text-gray-300 text-sm select-none">|</span>
      <button
        onClick={() => switchLocale('vi' as Locale)}
        disabled={locale === 'vi' || isPending}
        className={`px-3 py-1 rounded text-sm font-medium transition-all duration-200 ${
          locale === 'vi'
            ? 'bg-gray-800 text-white cursor-default'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer'
        } disabled:opacity-50`}
        aria-label="Switch to Vietnamese"
      >
        VI
      </button>
    </div>
  )
}
