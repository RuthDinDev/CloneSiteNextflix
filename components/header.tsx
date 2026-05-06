'use client'

import { Button } from '@/components/ui/button'
import { ChevronDown, Globe } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-4 py-4 md:px-12">
      <div className="flex items-center justify-between">
        <div className="text-primary font-bold text-2xl md:text-4xl tracking-tight">
          STREAMFLIX
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="border-foreground/30 bg-transparent text-foreground hover:bg-foreground/10">
                <Globe className="size-4" />
                <span className="hidden sm:inline">Français</span>
                <ChevronDown className="size-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Français</DropdownMenuItem>
              <DropdownMenuItem>English</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium">
            S&apos;identifier
          </Button>
        </div>
      </div>
    </header>
  )
}
