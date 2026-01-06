'use client'
import { Cart } from '@/components/Cart'
import { OpenCartButton } from '@/components/Cart/OpenCart'
import { LogoIcon } from '@/components/icons/logo'
import { CMSLink } from '@/components/Link'
import { Button } from "@/components/ui/button"
import { cn } from '@/utilities/cn'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Suspense } from 'react'
import type { Header, Media } from 'src/payload-types'; // Added Media type
import { MobileMenu } from './MobileMenu'

type Props = {
  header: Header
}

export function HeaderClient({ header }: Props) {
  const menu = header.navItems || []
  const pathname = usePathname()
  
  // Cast logo as Media to get access to .url and .alt
  const logoData = header.logo as Media 

  return (
    <div className="relative z-20">
      <nav className="flex px-3 items-center justify-between py-4 md:px-12 lg:px-28 gap-4 md:gap-8 lg:gap-24">
        {/* Section 1: Logo */}
        <div className="flex items-center justify-start flex-1">
          <Link className="flex items-center py-2" href="/">
            <LogoIcon 
              url={logoData?.url || ''} 
              alt={logoData?.alt || ''} 
              className="object-contain" 
            />
          </Link>
        </div>

        {/* Section 2: Navlinks */}
        <div className="hidden lg:flex items-center justify-center mt-4 flex-1">
          {menu.length ? (
            <ul className="flex gap-4 lg:gap-8 items-center text-[clamp(1rem,0.5rem+1vw,1.5rem)]">
              {menu.map((item) => (
                <li key={item.id}>
                  <CMSLink
                    {...item.link}
                    size={'clear'}
                    className={cn('relative navLink whitespace-nowrap', {
                      active:
                        item.link.url && item.link.url !== '/'
                          ? pathname.includes(item.link.url)
                          : false,
                    })}
                    appearance="nav"
                  />
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* Section 3: Cart, Shop Now, and Mobile Menu */}
        <div className="flex items-center justify-end gap-4 md:gap-8 mt-4 flex-1">
          <div className="flex items-center gap-4 md:gap-6 shrink-0 text-[clamp(1rem,0.5rem+1vw,1.5rem)]">
            <Suspense fallback={<OpenCartButton />}>
              <Cart />
            </Suspense>
            
            <Button variant="shopnow" size='default' className='hidden md:flex py-8 px-9' asChild>
              <Link href="/shop">
                Shop Now
              </Link>
            </Button>
          </div>

          <div className="block md:hidden">
            <Suspense fallback={null}>
              <MobileMenu menu={menu} />
            </Suspense>
          </div>
        </div>
      </nav>
    </div>
  )
}