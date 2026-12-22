import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const metadata = {
  title: 'Contact | SDG Dashboard',
  description: 'Contactgegevens, locatie en openingstijden van het SDG Dashboard',
}

export default async function ContactPage() {
  return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-800">
      <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Contact opnemen</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">Neem contact met ons op via telefoon of stuur ons een email, bezoek onze locatie of bekijk de openingstijden hieronder.</p>
      </div>
 
      <div className="grid gap-6 md:grid-cols-2 md:grid-rows-3">
        <Card className="md:col-span-2 md:row-span-2">
          <CardContent>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Locatie</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">U kunt ons bezoeken op het volgende adres:</p>
            <p className="not-italic text-sm text-gray-800 dark:text-gray-200 mb-4">Brasserskade 1, 2289 BM Delft, Nederland</p>
            <img src="/assets/map.jpg" alt="Locatie op kaart" className="w-full h-auto mb-4 rounded" />
          </CardContent>
        </Card>

     
        <Card>
          <CardContent>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">E-mail</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Mail ons voor vragen en ondersteuning.</p>
            <p className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-4">sdggoals@gmail.com</p>
            
            <p>------------------------------------</p>

            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Telefoon</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Bel ons voor vragen en ondersteuning.</p>
            <p className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-4">+31 20 123 4567</p>
            <a href="">
              <Button>Bel ons</Button>
            </a>
          </CardContent>
        </Card>

       

        <Card>
          <CardContent>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Openingstijden</h2>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-3">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Klik hier onder om de openingstijden te zien.</p>
                        <select className="block appearance-none w-full bg-white border border-gray-400 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline">
                            <option>Maandag: van 8:30 tot 17:00</option>
                            <option>Dinsdag: van 8:30 tot 17:00</option>
                            <option>Woensdag: van 9:00 tot 18:00</option>
                            <option>Donderdag: van 8:30 tot 17:00</option>
                            <option>Vrijdag: van 8:30 tot 17:00</option>
                            <option>Zaterdag: van 8:30 tot 17:00</option>
                            <option>Zondag: van 9:00 tot 15:00</option>
                        </select>
                    </div>
          </CardContent>
        </Card>
      </div>
      </div>
    </div>
  )
}