import { cn } from '@/utilities/cn'
import React from 'react'

import type { Product } from '@/payload-types'

import { Card } from '../Card/index'

export type Props = {
  posts: Product[]
  archiveLayout?: 'grid' | 'list'
  showCategories?: boolean
}

export const CollectionArchive: React.FC<Props> = (props) => {
  const { posts, archiveLayout = 'grid', showCategories } = props

  return (
    <div className={cn('container')}>
      <div>
        <div className={cn(
          "grid gap-y-4 gap-x-4 lg:gap-y-8 lg:gap-x-8 xl:gap-x-8",
          archiveLayout === 'grid' 
            ? "grid-cols-4 sm:grid-cols-8 lg:grid-cols-12" 
            : "grid-cols-1"
        )}>
          {posts?.map((result, index) => {
            if (typeof result === 'object' && result !== null) {
              return (
                <div 
                  className={cn(
                    archiveLayout === 'grid' ? "col-span-4" : "col-span-1"
                  )} 
                  key={index}
                >
                  <Card 
                    doc={result} 
                    showCategories={showCategories}
                    className={archiveLayout === 'list' ? 'flex flex-row gap-6' : ''}
                  />
                </div>
              )
            }

            return null
          })}
        </div>
      </div>
    </div>
  )
}
