import { Product } from '@/payload-types';
import { cn } from '@/utilities/cn';
import Link from 'next/link';
import React from 'react';
import { Media } from '../Media';

export const HeroCard: React.FC<{ doc: Product; className?: string; imageOverride?: any }> = ({ 
  doc, 
  className,
  imageOverride
}) => {
  const { title, slug, meta, centerImage, gallery, cardImage } = doc as any
  const { image: metaImage } = meta || {}
  const galleryImage = gallery?.[0]?.image
  const backgroundImage = imageOverride || cardImage || metaImage || galleryImage

  return (
    <Link 
      href={`/products/${slug}`} 
      className={cn("group relative block w-full h-[500px] overflow-hidden rounded-3xl bg-gray-900 shadow-2xl", className)}
    >
    
      <div className="absolute inset-0 z-0 transition-transform duration-500 group-hover:scale-105">
        {backgroundImage && typeof backgroundImage !== 'string' && (
          <Media resource={backgroundImage} fill className="object-cover" />
        )}
      </div>

     
      {centerImage && typeof centerImage !== 'string' && (
        <div className="absolute inset-0 z-10 flex items-center justify-center p-12 transition-transform duration-500 group-hover:scale-110">
          <Media resource={centerImage} className="max-w-full max-h-full object-contain filter drop-shadow-2xl" />
        </div>
      )}

     
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

   
      <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end text-white">
        <div className="space-y-2">
         
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest uppercase bg-white/20 backdrop-blur-md rounded-full">
            Featured Product
          </span>
          
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            {title}
          </h2>
          
          <p className="max-w-md text-gray-200 line-clamp-2 text-lg">
            {meta?.description}
          </p>

          <div className="flex items-center justify-between pt-4">
             <span className="text-2xl font-light">
             
               $99.00 
             </span>
             
             <div className="bg-white text-black px-6 py-3 rounded-full font-bold transform transition-all group-hover:bg-[#351d1d] group-hover:text-white">
               Shop Now
             </div>
          </div>
        </div>
      </div>
    </Link>
  )
}