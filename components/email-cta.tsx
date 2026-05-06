'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChevronRight } from 'lucide-react'

export function EmailCTA() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle subscription
  }

  return (
    <section className="py-12 px-4 text-center">
      <p className="text-foreground/80 mb-4 text-sm md:text-base">
        Prêt à regarder ? Saisissez votre adresse e-mail pour vous abonner ou réactiver votre abonnement.
      </p>
      
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-xl mx-auto">
        <Input
          type="email"
          placeholder="Adresse e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-14 bg-background/50 border-foreground/30 text-foreground placeholder:text-foreground/50"
        />
        <Button type="submit" size="lg" className="h-14 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg">
          Commencer
          <ChevronRight className="size-5" />
        </Button>
      </form>
    </section>
  )
}
