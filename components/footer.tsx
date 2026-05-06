'use client'

import { Button } from '@/components/ui/button'
import { ChevronDown, Globe } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const footerLinks = [
  ['FAQ', 'Centre d\'aide', 'Compte', 'Presse'],
  ['Relations Investisseurs', 'Recrutement', 'Modes de lecture', 'Conditions d\'utilisation'],
  ['Confidentialité', 'Préférences de cookies', 'Mentions légales', 'Nous contacter'],
  ['Test de vitesse', 'Informations légales', 'Seulement sur StreamFlix', ''],
]

export function Footer() {
  return (
    <footer className="py-8 px-4 md:px-12 border-t border-border/30">
      <div className="max-w-5xl mx-auto">
        <a href="#" className="text-muted-foreground hover:underline text-sm mb-6 inline-block">
          Des questions ? Contactez-nous.
        </a>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {footerLinks.map((column, colIndex) => (
            <div key={colIndex} className="space-y-3">
              {column.map((link, linkIndex) => (
                link && (
                  <a
                    key={linkIndex}
                    href="#"
                    className="block text-muted-foreground hover:underline text-xs md:text-sm"
                  >
                    {link}
                  </a>
                )
              ))}
            </div>
          ))}
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="border-foreground/30 bg-transparent text-foreground hover:bg-foreground/10 mb-4">
              <Globe className="size-4" />
              Français
              <ChevronDown className="size-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Français</DropdownMenuItem>
            <DropdownMenuItem>English</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <p className="text-muted-foreground text-xs mb-2">
          StreamFlix Cameroun
        </p>
        
        <p className="text-muted-foreground/60 text-xs">
          Cette page est protégée par Google reCAPTCHA pour nous assurer que vous n&apos;êtes pas un robot.
        </p>
      </div>
    </footer>
  )
}
