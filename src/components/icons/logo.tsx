import { cn } from '@/utilities/cn'
import Image from 'next/image'

type LogoProps = {
  url?: string
  alt?: string
  className?: string
  width?: number
  height?: number
}

export function LogoIcon({ url, alt, className, width, height }: LogoProps) {
  if (!url) return null;

  return (
    <Image
      src={url}
      alt={alt || 'Logo'}
      width={width || 400} // Intrinsic width for optimization
      height={height || 120} // Intrinsic height for optimization
      className={cn('h-auto w-[clamp(120px,12vw,220px)]', className)}
      priority // Ensures the logo loads immediately
    />
  )
}