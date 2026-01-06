import type { StaticImageData } from 'next/image'

import { RichText } from '@/components/RichText'
import type { MediaBlock as MediaBlockProps } from '@/payload-types'
import { cn } from '@/utilities/cn'
import React from 'react'

import { Media } from '../../components/Media'

export const MediaBlock: React.FC<
  MediaBlockProps & {
    id?: string | number
    maxwidth?: number
    borderRadius?: number
    breakout?: boolean
    captionClassName?: string
    className?: string
    enableGutter?: boolean
    imgClassName?: string
    staticImage?: StaticImageData
    disableInnerContainer?: boolean
  }
> = (props) => {
  const {
    captionClassName,
    maxwidth,
    borderRadius,
    className,
    enableGutter = true,
    imgClassName,
    media,
    staticImage,
    disableInnerContainer,
  } = props

  let caption
  if (media && typeof media === 'object') caption = media.caption

  const containerStyle: React.CSSProperties = {
    maxWidth: maxwidth ? `${maxwidth}px` : '100%',
    marginLeft: 'auto',   
    marginRight: 'auto',
    width: '100%',
  }


  const imageStyle: React.CSSProperties = {
    borderRadius: borderRadius ? `${borderRadius}px` : undefined,
    overflow: 'hidden', 
  }
  return (
    <div
      className={cn(
        '',
        {
          container: enableGutter,
        },
        className,
      )}
      style={containerStyle}
    >
      <div className="border border-border" style={imageStyle}>
        <Media
          imgClassName={cn('w-full', imgClassName)}
          resource={media}
          src={staticImage}
        />
      </div>
      {caption && (
        <div
          className={cn(
            'mt-6',
            {
              container: !disableInnerContainer,
            },
            captionClassName,
          )}
        >
          <RichText data={caption} enableGutter={false} />
        </div>
      )}
    </div>
  )
}
