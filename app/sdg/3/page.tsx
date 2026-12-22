import React from 'react'
import { Select } from "@/components/ui/select"
import { getData } from "@/app/utils/api"
import { LineChart } from '@/components/charts/LineChart'
import { prisma } from '@/lib/prisma'
import { BarChart } from '@/components/charts/BarChart'
import { Card, CardContent } from '@/components/ui/Card'
import { getSDGById, formatMetricValue } from '@/lib/data'
import { SDGInfo, SDGMetric } from '@/lib/types'
import { Kpi } from "@/components/ui/Kpi"
import { Button } from "@/components/ui/Button"
import { BUILD_ID_FILE } from "next/dist/shared/lib/constants"

type PageProps = {
  searchParams?: {
    countryId?: string;
  }
}

async function getSdgCountriesAsOptions(){
    const sdgCountries = await prisma.sdgcountry.findMany();

    const options : any[] = [];
    sdgCountries.forEach((item : any) =>{
      options.push ({
        value: item.id,
        label: item.name
      })
    })
    return options;
}


async function getSdgData(countryId : number){
 const sdgData = await prisma.sdgvalue.findMany( {
  where: {
    country_id: countryId,
    serie_id: 5
  },
  include: {
    sdgserie: true,
    sdgcountry: true
  },
  orderBy:{
    year: 'asc'
  }});
  return sdgData;
}

function prepareDataForGraph(sdgData: any[]){
  const labels : string[] = [];
  const values : number[] = [];

  sdgData.forEach((item) =>{
  labels.push(item.year ? item.year?.toString() : '-1');
  values.push(item.value ? item.value.toNumber() : -1);
  })
  const data = {
    labels: labels,
    datasets: [{
      label: sdgData[0]?.sdgserie.description,
      data: values,
      backgroundColor: 'yellow',
      borderColor: 'black',
      borderWidth: 1
    }]
  }
  return data;
}

function getLastAndPreviousValid(values: Array<number | null | undefined> | undefined | null) {
  if (!values || !values.length) return { last: 0, previous: 0 }
  let last: number | null = null
  let previous: number | null = null
  for (let i = values.length - 1; i >= 0; i--) {
    const v = values[i]
    if (typeof v === 'number' && isFinite(v) && v !== -1) {
      if (last === null) last = v
      else {
        previous = v
        break
      }
    }
  }
  if (last === null) return { last: 0, previous: 0 }
  return { last, previous: previous ?? last }
}

function computeAverage(values: Array<number | null | undefined> | undefined | null) {
  if (!values || !values.length) return null
  const valid = values.filter((v): v is number => typeof v === 'number' && isFinite(v) && v !== -1)
  if (!valid.length) return null
  const sum = valid.reduce((acc, v) => acc + v, 0)
  return sum / valid.length
}

function getValidNumbers(values: Array<number | null | undefined> | undefined | null) {
  if (!values) return []
  return values.filter((v): v is number => typeof v === 'number' && isFinite(v) && v !== -1)
}

function computeMaxMin(values: number[]) {
  if (!values || !values.length) return { max: 0, min: 0 }
  let max = values[0]
  let min = values[0]
  for (const v of values) {
    if (v > max) max = v
    if (v < min) min = v
  }
  return { max, min }
}

export default async function DashboardPage({ searchParams }: PageProps){
   const countryIdParam = searchParams?.countryId ?? "";
  const countryId = countryIdParam ? Number(countryIdParam) : -1;


  console.log(countryId);
  const sdgDataSerie1 = await getSdgData(countryId);
  // const sdgDataSerie2 = await getSdgData(2);
  const dataForChart1 = prepareDataForGraph(sdgDataSerie1);
  // const dataForChart2 = prepareDataForGraph(sdgDataSerie2);


 

  const optionArray = await getSdgCountriesAsOptions();

  // const sdgData = await getSdgData(countryId);
  // const data = prepareDataForGraph(sdgData)

  const options = {
    responsive: true
  }
  
  return (
    <div>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <div className="mb-8">
          <div className="flex items-start gap-6 mb-6">
            {/* SDG Icon */}
            <div
              className="w-24 h-24 rounded-xl flex items-center justify-center text-5xl flex-shrink-0"
              
            >
             
            </div>
            
            {/* SDG Info */}
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                SDG 3 
                <p className="bg-green-500 w-12">🏥</p>
                <p>Waarborg een gezond leven en bevorder welzijn voor iedereen</p>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                
              </p>
              
              {/* TODO (Optioneel): Voeg favoriet knop toe bij authenticatie */}
              {/* {isAuthenticated && (
                <Button onClick={handleToggleFavorite}>
                  {isFavorite ? '⭐ Favoriet' : '☆ Toevoegen'}
                </Button>
              )} */}
            </div>
          </div>
        </div>

        {/* KPI Section */}
        {/* TODO: Implementeer KPI cards */}
        {/* Hint: Gebruik de KPI component uit components/ui/KPI.tsx */}
        {/* Bereken: laatste jaar, vorig jaar, trend */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {
            (() => {
              const values = dataForChart1.datasets[0].data as number[]
              const { last, previous } = getLastAndPreviousValid(values)
              const average = computeAverage(values)
              const valid = getValidNumbers(values)
              const { max, min } = computeMaxMin(valid)
              return (
                <>
                  <Kpi title="Laatste waarde" value={last} previousValue={previous} />
                  <Kpi title="Vorige waarde" value={previous} previousValue={previous} />
                  <Kpi title="Gemiddelde" value={average !== null ? average.toFixed(2) : '-'} previousValue={average ?? 0} />
                  <Kpi title="Max / Min" value={`${max} / ${min}`} previousValue={max} />
                </>
              )
            })()
          }
        </div>

        <div>
          Filter Bar
        {/* TODO: Implementeer FilterBar component */}
          <div className="mb-8">
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-3">
             <form method='GET'>
                  <Select id="countryId" name="countryId"
                  options={optionArray} ></Select>

                  <Button>Submit</Button>
             </form>      
                    </div>                                      
          </div>
        </div>

        {/* Charts Section */}
        {/* TODO: Implementeer charts op basis van SDG nummer */}
        
        {/* Gebruik LineChart, BarChart, PieChart componenten */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-8 text-center text-gray-500">
              <p>TODO: Implementeer charts voor SDG </p>
              <div className="text-sm mt-2">
               {/* Land: {sdgDataSerie1[0].sdgcountry?.name} */}
                <BarChart data={dataForChart1} />
              </div>
              <div>
               
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Table */}
        {/* TODO: Implementeer data tabel met Table component */}
         <div className="mt-8">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Gegevenstabel</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Land</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Jaar</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Metric</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Waarde</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Bron</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                    {sdgDataSerie1.map((row: any) => (
                      <tr key={row.id}>
                        <td className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200">{row.sdgcountry?.name ?? '-'}</td>
                        <td className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200">{row.year ?? '-'}</td>
                        <td className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200">{row.sdgserie?.description ?? row.metricKey ?? '-'}</td>
                        <td className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200">{formatMetricValue(row.value ? row.value.toNumber() : null)}</td>
                        <td className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200">{row.source ?? '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div> 
      </div>
    </div>
      {/* <div>
          <h1>Data for {sdgData[0].sdgcountry?.name}</h1>
          <BarChart data={data}></BarChart>
      </div>
      <div className="mb-8">
          <Card>
            <CardContent className="p-8 text-center text-gray-500">
              <p>TODO: Implementeer charts voor SDG</p>
              <p className="text-sm mt-2">
                <LineChart data={data} />
              </p>
              <p className="text-xs mt-2">
                Data beschikbaar: metrics
              </p>
            </CardContent>
          </Card>
        </div> */}
    </div>
  )
}
