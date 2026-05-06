'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChevronRight, AlertCircle } from 'lucide-react'

export function HeroSection() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setError(true)
    } else {
      setError(false)
      // Handle subscription
    }
  }

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40"
        style={{
          backgroundImage: `linear-gradient(to top, var(--background) 0%, transparent 50%, var(--background) 100%), url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-background/60" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto pt-20">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
          Films et séries en illimité, et bien plus
        </h1>
        <p className="text-lg md:text-xl text-foreground/90 mb-6">
          À partir de 2,99 $US. Annulable à tout moment.
        </p>
        <p className="text-foreground/80 mb-4 text-sm md:text-base">
          Prêt à regarder ? Saisissez votre adresse e-mail pour vous abonner ou réactiver votre abonnement.
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-xl mx-auto">
          <div className="flex-1 relative">
            <Input
              type="email"
              placeholder="Adresse e-mail"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError(false)
              }}
              className={`h-14 bg-background/50 border-foreground/30 text-foreground placeholder:text-foreground/50 ${error ? 'border-primary' : ''}`}
            />
            {error && (
              <div className="flex items-center gap-1 text-primary text-sm mt-1 absolute -bottom-6 left-0">
                <AlertCircle className="size-4" />
                <span>L&apos;adresse e-mail est obligatoire.</span>
              </div>
            )}
          </div>
          <Button type="submit" size="lg" className="h-14 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg">
            Commencer
            <ChevronRight className="size-5" />
          </Button>
        </form>
      </div>
    </section>
  )
}
