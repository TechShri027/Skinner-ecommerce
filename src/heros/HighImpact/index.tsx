'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'

export const HighImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('dark')
  })

  return (
    <div className="px-8 pb-8 -mt-[3rem]">
      <div
        className="relative min-h-[130vh] flex items-center text-white rounded-4xl overflow-hidden"
        data-theme="dark"
      >
        <div className="z-10 relative px-6 md:px-14 py-10">
          <div className="max-w-[48rem] text-left">
            {richText && (
              <RichText
                className="mb-8 [&_h1]:font-['Ortica',arial,sans-serif] [&_h1]:font-normal [&_h1]:text-7xl [&_h1]:md:text-8xl [&_h1]:mb-6 [&_p]:font-['Ortica',arial,sans-serif] [&_p]:font-normal [&_p]:text-xl [&_p]:md:text-2xl [&_p]:opacity-90"
                data={richText}
                enableGutter={false}
              />
            )}
            {Array.isArray(links) && links.length > 0 && (
              <ul className="flex justify-start gap-4">
                {links.map(({ link }, i) => {
                  return (
                    <li key={i}>
                      <CMSLink size="lg" {...link} />
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
        <div className="absolute inset-0 select-none">
          {media && typeof media === 'object' && (
            <Media fill imgClassName="object-cover" priority resource={media} />
          )}
        </div>
      </div>
    </div>
  )
}
