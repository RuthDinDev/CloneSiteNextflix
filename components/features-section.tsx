import { Tv, Download, Smartphone, Users } from 'lucide-react'

const features = [
  {
    icon: Tv,
    title: 'Regardez sur votre TV',
    description: 'Regardez sur votre Smart TV, PlayStation, Xbox, Chromecast, Apple TV, lecteur Blu-ray et bien plus.',
  },
  {
    icon: Download,
    title: 'Téléchargez vos séries pour les regarder hors connexion',
    description: 'Enregistrez vos programmes préférés et ayez toujours quelque chose à regarder.',
  },
  {
    icon: Smartphone,
    title: 'Où que vous soyez',
    description: 'Regardez des films et séries en accès illimité sur votre TV, smartphone, tablette et ordinateur.',
  },
  {
    icon: Users,
    title: 'Créez des profils pour les enfants',
    description: 'Les enfants découvrent de nouvelles aventures et retrouvent leurs personnages préférés dans un espace bien à eux, déjà inclus dans votre abonnement.',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-12 px-4 md:px-12">
      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-8">
        Encore plus de raisons de vous abonner
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-lg p-6 flex flex-col justify-between min-h-[240px]"
          >
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
            <div className="flex justify-end mt-4">
              <feature.icon className="size-12 text-primary" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
