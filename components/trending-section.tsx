'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const trendingShows = [
  {
    id: 1,
    title: 'Le Mystère Noir',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=450&fit=crop',
  },
  {
    id: 2,
    title: 'Flammes de Guerre',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=450&fit=crop',
  },
  {
    id: 3,
    title: 'Aventure Extrême',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=300&h=450&fit=crop',
  },
  {
    id: 4,
    title: 'Séduction Fatale',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop',
  },
  {
    id: 5,
    title: 'L\'Évasion',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=450&fit=crop',
  },
  {
    id: 6,
    title: 'Nuit sans Fin',
    image: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop',
  },
]

export function TrendingSection() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="py-12 px-4 md:px-12">
      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6">
        Tendances actuelles
      </h2>
      
      <div className="relative group">
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 hover:bg-background/90 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scroll('left')}
        >
          <ChevronLeft className="size-6" />
        </Button>
        
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {trendingShows.map((show, index) => (
            <div
              key={show.id}
              className="relative flex-shrink-0 w-32 md:w-44 cursor-pointer group/item transition-transform hover:scale-105"
            >
              <div className="relative aspect-[2/3] rounded-md overflow-hidden">
                <img
                  src={show.image}
                  alt={show.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-1.5 py-0.5 rounded">
                  N
                </div>
              </div>
              <span 
                className="absolute -bottom-2 -left-4 text-7xl md:text-8xl font-black text-foreground/20"
                style={{ 
                  WebkitTextStroke: '2px rgba(255,255,255,0.5)',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                }}
              >
                {index + 1}
              </span>
            </div>
          ))}
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 hover:bg-background/90 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scroll('right')}
        >
          <ChevronRight className="size-6" />
        </Button>
      </div>
    </section>
  )
}
