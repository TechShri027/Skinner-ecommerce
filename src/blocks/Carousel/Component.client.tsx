'use client'
import type { Media, Product } from '@/payload-types'

import { GridTileImage } from '@/components/Grid/tile'
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import AutoScroll from 'embla-carousel-auto-scroll'
import Link from 'next/link'
import React from 'react'

export const CarouselClient: React.FC<{ products: Product[] }> = ({ products }) => {
  if (!products?.length) return null

  // Purposefully duplicating products to make the carousel loop and not run out of products on wide screens.
  const carouselProducts = [...products, ...products, ...products]

  const plugins = React.useMemo(
    () => [
      AutoScroll({
        playOnInit: true,
        speed: 1,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
    [],
  )

  return (
    <Carousel className="w-full" opts={{ align: 'start', loop: true }} plugins={plugins}>
      <CarouselContent>
        {carouselProducts.map((product, i) => {
          const productMetaImage =
            typeof product.meta?.image === 'object' ? product.meta?.image : null
          const productGalleryImage =
            product.gallery &&
            product.gallery.length > 0 &&
            typeof product.gallery[0].image === 'object'
              ? product.gallery[0].image
              : null

          const imageToUse = productMetaImage || productGalleryImage

          return (
            <CarouselItem
              className="relative h-[80vh] max-h-[600px] w-2/3 max-w-[475px] flex-none md:w-1/3 border-none"
              key={`${product.slug}${i}`}
            >
              <Link className="relative h-full w-full" href={`/products/${product.slug}`}>
                <GridTileImage
                  label={{
                    amount: product.priceInUSD!,
                    title: product.title,
                  }}
                  media={imageToUse as Media}
                />
              </Link>
            </CarouselItem>
          )
        })}

      </CarouselContent>
    </Carousel>
  )
}
