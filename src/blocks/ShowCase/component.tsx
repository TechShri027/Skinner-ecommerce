import React from 'react'
import { HeroCard } from '../../components/Card/Herocard'
import { Media } from '../../components/Media'

export const ShowcaseBlock: React.FC<any> = ({ backgroundImage, cards, overlayOpacity }) => {
  return (
    <section className="relative w-full min-h-[300px] flex items-center py-20">
   
      <div className="absolute inset-0 z-0">
        <Media resource={backgroundImage} fill className="object-cover" />

        <div 
          className="absolute inset-0 bg-white" 
          style={{ opacity: (overlayOpacity || 30) / 100 }}
        />
      </div>

   
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards?.map((item: any, index: number) => (
            <div key={index} className="transform hover:-translate-y-2 transition-transform duration-300">
              <HeroCard 
                doc={item.product} 
                imageOverride={item.imageOverride}
                className="shadow-2xl bg-white/90" 
              />
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}