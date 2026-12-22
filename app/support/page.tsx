import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useState } from 'react'
import test from 'node:test'

export const metadata = {
  title: 'Ondersteuning | SDG Dashboard',
  description: 'Ondersteuning bij mogelijke vragen over de dashboards',
}

export default async function SupportPage() {
  return (
    
  <div className="min-h-screen bg-slate-50 dark:bg-slate-800">
    <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Hulp of Support nodig?
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Dan bent u op het goede plek. Hier kunt u vragen of fouten met/op het dashboard melden.
          </p>
        </div>
    <div className="grid grid-cols-4 gap-4 ">
    <div className=" max-w-sm rounded overflow-hidden shadow-lg border-2 border-solid border-cyan-600 text-center">
                <div className='block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2'>
                  Ondersteuning formulier
                  <br></br>
                </div>
                <br></br>
          <form className='p-6' action="/search">
            {/* On submission, the input value will be appended to
                the URL, e.g. /search?query=abc */}
                <label className='block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2' >
                  Wat wilt u doen?
                </label>
                <select className="  text-gray-700 text-xs font-bold block appearance-none w-full bg-white border border-gray-400 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline">
                  <option className='block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2'>Vraag.</option>
                  <option className='block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2'>Fout melden.</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
                <br></br>
                <div className="flex flex-wrap -mx-3 mb-6">
                  <div className="w-full px-3">
                    <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                      E-mail
                    </label>
                    <input className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-white-500" id="grid-password" type="password" placeholder="E-mail" />
                  </div>
                </div>
                <div className="flex flex-wrap -mx-3 mb-6">
                  <div className="w-full px-3">
                    <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                      Text area
                    </label>
                    <input className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-white-500" id="grid-password" type="password" placeholder="Vul hier uw vraag/fout melding in" />
                  </div>
                </div>
            <input name="query" />
            <br></br>
            <button className="bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 border-b-4 border-blue-700 hover:border-blue-500 rounded" type="submit">Submit</button>
          </form>
    </div>
                      <Card className=''>
                          <CardContent>
                                <div className="flex items-start space-x-4"></div>
                          </CardContent>
                      </Card>
                      <Card className=''>
                          <CardContent>
                                <div className="flex items-start space-x-4"></div>
                          </CardContent>
                      </Card>
          <div className="text-center mb-12">
            <div className=" max-w-sm rounded overflow-hidden shadow-lg text-center">
                    <Card className='h-full' >
                          <CardContent>
                                <div className="flex items-start space-x-4">
                                      <div className="flex-1 ">
                                        <div className="flex items-start justify-between ">
                                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 ">
                                          Hier is onze E-mail zodat u ons kan bereiken zonder de site.
                                          </h3>
                                        </div>
                                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-3">
                                          sdggoals@gmail.com
                                          </p>
                                      </div>
                                  </div>
                                  <div className="flex-1 border-t-4 border-indigo-500 ...">
                                        <div className="flex items-start justify-between">
                                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                          Hier is onze telefoonnummer om ons te kunnen bereiken via een telefoon.
                                          </h3>
                                        </div>
                                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-3">
                                          +31 20 123 4567
                                          </p>
                                      </div>
                          </CardContent>
                      </Card>
                      <br></br>
                      <Card className='h-full '>
                          <CardContent>
                                <div className="flex items-end space-x-4">
                                      <div className="flex-1">
                                        <div className="flex items-end justify-between">
                                          <h3 className="text-lg  text-gray-900 dark:text-gray-100">
                                          Hier zijn de tijden wanneer we bereikbaar zijn zodat u weet wanneer u het best vragen kan stellen of bellen. Selecteer de dag om de tijd te zien.
                                          </h3>
                                        </div>
                                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-3">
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
                                      </div>
                                  </div>
                          </CardContent>
                      </Card>
            </div>
        </div>  
    </div>       
  </div> 
)
}