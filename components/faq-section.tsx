'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Plus } from 'lucide-react'

const faqs = [
  {
    question: "StreamFlix, qu'est-ce que c'est ?",
    answer: "StreamFlix est un service de streaming qui propose une vaste sélection de séries, films, documentaires et autres contenus sur des milliers d'appareils connectés à Internet. Regardez autant que vous voulez, quand vous voulez, sans aucune publicité, le tout pour un tarif mensuel très attractif.",
  },
  {
    question: 'Combien coûte StreamFlix ?',
    answer: "Regardez StreamFlix sur votre smartphone, tablette, Smart TV, ordinateur portable ou appareil de streaming, le tout pour un tarif mensuel fixe. Les offres vont de 2,99 $US à 17,99 $US par mois. Pas de frais supplémentaires, pas d'engagement.",
  },
  {
    question: 'Où puis-je regarder StreamFlix ?',
    answer: "Regardez où vous voulez, quand vous voulez. Connectez-vous à votre compte pour regarder StreamFlix en ligne sur streamflix.com depuis votre ordinateur, ou sur n'importe quel appareil connecté à Internet proposant l'application StreamFlix.",
  },
  {
    question: 'Comment puis-je annuler mon offre ?',
    answer: "StreamFlix est flexible. Sans contrat contraignant ni engagement, vous pouvez facilement annuler votre compte en ligne en deux clics. Pas de frais d'annulation. Démarrez ou arrêtez votre compte à tout moment.",
  },
  {
    question: 'Que puis-je regarder sur StreamFlix ?',
    answer: "StreamFlix dispose d'une large bibliothèque de longs métrages, documentaires, séries, animés, programmes originaux primés, et bien plus encore. Regardez autant que vous voulez, quand vous voulez.",
  },
  {
    question: 'Est-ce que StreamFlix est adapté aux enfants ?',
    answer: "L'expérience StreamFlix Jeunesse est incluse dans votre abonnement pour vous permettre de contrôler les contenus auxquels vos enfants ont accès. Les profils Jeunesse sont assortis de contrôles parentaux qui vous permettent de restreindre la maturité des contenus que vos enfants peuvent regarder et de bloquer les titres que vous ne voulez pas qu'ils voient.",
  },
]

export function FAQSection() {
  return (
    <section className="py-12 px-4 md:px-12 max-w-4xl mx-auto">
      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6">
        Foire aux questions
      </h2>
      
      <Accordion type="single" collapsible className="space-y-2">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="bg-secondary border-none rounded-sm"
          >
            <AccordionTrigger className="px-6 py-5 text-lg font-normal hover:no-underline [&[data-state=open]>svg]:rotate-45 [&>svg]:hidden">
              <span className="text-left">{faq.question}</span>
              <Plus className="size-6 shrink-0 text-foreground transition-transform duration-200" />
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-5 text-base text-foreground/90 border-t border-background">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
