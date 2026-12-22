import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { getAllSDGs } from '@/lib/data'
import Link from 'next/link'

export const metadata = {
  title: 'Overzicht | SDG Dashboard',
  description: 'Bekijk alle Duurzame Ontwikkelingsdoelen',
}

export default async function OverviewPage() {
  // TODO: Haal alle SDG data op
  const allSDGs = getAllSDGs()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Duurzame Ontwikkelingsdoelen
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            De 17 Duurzame Ontwikkelingsdoelen zijn een universele oproep tot actie om armoede te beëindigen,
            de planeet te beschermen en welvaart voor iedereen te waarborgen tegen 2030.
          </p>
        </div>

        {/* SDG Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allSDGs.map((sdg) => {
            const card = (
              <div className={`transition-transform duration-150 ${sdg.implemented ? 'group hover:shadow-lg hover:-translate-y-1' : 'opacity-70'}`}>
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div
                          className="h-12 w-12 rounded-full flex items-center justify-center text-white text-lg"
                          style={{ backgroundColor: sdg.color }}
                          aria-hidden
                        >
                          {sdg.icon}
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            SDG {sdg.number}: {sdg.title}
                          </h3>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-3">
                          {sdg.description}
                        </p>

                        <div className="mt-4">
                          {sdg.implemented ? (
                            <Button variant="primary" size="sm">Bekijk dashboard</Button>
                          ) : (
                            <Button variant="outline" size="sm" disabled>Niet beschikbaar</Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )

            return sdg.implemented ? (
              <Link href={`/sdg/${sdg.number}`} key={sdg.number} className="no-underline">
                {card}
              </Link>
            ) : (
              <div key={sdg.number}>
                {card}
              </div>
            )
          })}
        </div>

        {/* Info Section (optioneel) */}
        {/* TODO: Voeg info sectie toe over het dashboard */}

      </div>
    </div>
  )
}


