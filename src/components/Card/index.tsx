import { Product } from '@/payload-types'
import { cn } from '@/utilities/cn'
import Link from 'next/link'
import React from 'react'
import { Media } from '../Media'

// 1. Define the interface to include the extra props
export interface CardProps {
  doc: Product
  className?: string
  relationTo?: string
  showCategories?: boolean
}

// 2. Apply the interface to the component
export const Card: React.FC<CardProps> = ({ 
  doc, 
  className, 
  relationTo, 
  showCategories 
}) => {
  const { title, slug, meta, gallery } = doc
  const { image: metaImage } = meta || {}
  const galleryImage = gallery?.[0]?.image
  const imageToUse = metaImage || galleryImage

  const isList = className?.includes('flex-row')

  return (
    <div className={cn(
      "border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white",
      className
    )}>
      
      {/* Product Image */}
      <Link 
        href={`/products/${slug}`} 
        className={cn(
          "block overflow-hidden bg-gray-100 relative",
          isList ? "h-48 w-48 shrink-0" : "h-96 w-full"
        )}
      > 
        {imageToUse && typeof imageToUse !== 'string' ? (
          <Media resource={imageToUse} fill className="object-cover w-full h-full" />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
        )}
      </Link>

      {/* Product Info */}
      <div className="p-4 flex flex-col justify-center grow">
        {/* Optional: Show categories if the prop is true */}
        {showCategories && doc.categories && (
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">
            {doc.categories.map((cat, i) => typeof cat === 'object' && cat.title).join(', ')}
          </div>
        )}

        <h3 className="text-lg font-bold mb-2">
          <Link href={`/products/${slug}`}>{title}</Link>
        </h3>
        
        <p className="text-gray-600 text-sm line-clamp-2 mb-4">{meta?.description}</p>
        
        <div className="mt-auto">
          <Link 
            href={`/products/${slug}`} 
            className="inline-block w-full text-center bg-[#351d1d] text-white py-2 rounded-md hover:bg-[#654848] transition-colors"
          >
            View Product
          </Link>
        </div>
      </div>
    </div>
  )
}