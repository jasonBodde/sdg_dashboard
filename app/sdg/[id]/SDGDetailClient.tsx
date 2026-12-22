'use client'

import { useState, useMemo } from 'react'
import { SDGInfo, SDGMetric } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/Card'
import { calculateAverage, calculateTrend } from '@/lib/data'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { LineChart } from '@/components/charts/LineChart'
import { BarChart } from '@/components/charts/BarChart'
import { getData } from "@/app/utils/api"
import { GET } from "@/app/api/sdg/route"


async function getSdgData(){
 const sdgData = await prisma.sdgvalue.findMany( {
  where: {
    country_id: 130,
    serie_id: 12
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

export default async function DashboardPage(){
  const sdgData = await getSdgData();
  const labels : string[] = [];
  const values : number[] = [];

  sdgData.forEach((item) =>{
  labels.push(item.year ? item.year?.toString() : '-1');
  values.push(item.value ? item.value.toNumber() : -1);
  })

  const data = {
    labels: labels,
    datasets: [{
      label: sdgData[0].sdgserie?.description,
      data: values,
      backgroundColor: 'yellow',
      borderColor: 'black',
      borderWidth: 1
    }]
  }
  return (
    <div>
        <h1>Data for {sdgData[0].sdgcountry?.name}</h1>
        <BarChart data={data}></BarChart>
    </div>
  )
}

interface SDGDetailClientProps {
  sdg: SDGInfo
  metrics: SDGMetric[]
  isAuthenticated: boolean
  isFavorite: boolean
}



export  function SDGDetailClient({ 
  sdg, 
  metrics, 
  isAuthenticated, 
  isFavorite 
}: SDGDetailClientProps) {
  // TODO: Implementeer filter state
  const [filters, setFilters] = useState<{
    country?: string
    from?: number
    to?: number
  }>({})

  

  // TODO: Implementeer filtering logic
  const filteredMetrics = useMemo(() => {
  let filtered = metrics
  
  if (filters.country) {
    filtered = filtered.filter(m => m.country === filters.country)
  }
  if (filters.from) {
    filtered = filtered.filter(m => m.year >= filters.from)
  }
  if (filters.to) {
    filtered = filtered.filter(m => m.year <= filters.to)
  }
  
  return filtered
}, [metrics, filters])
const chartData = useMemo(() => {
  if (metrics.length === 0) return null

  const byMetricKey = metrics.reduce((acc, m) => {
    if (!acc[m.metricKey]) acc[m.metricKey] = []
    acc[m.metricKey].push(m)
    return acc
  }, {} as Record<string, SDGMetric[]>)

  return byMetricKey
}, [filteredMetrics])

// const lineChartData = data

const lineChartData = {
  labels: ['2018', '2019', '2020', '2021', '2022'],
  datasets: [
    {
      label: 'Nederland',
      data: [9.8, 9.3, 8.5, 8.8, 8.2],
      borderColor: sdg.color,
      backgroundColor: sdg.color + '20',
    },
    {
      label: 'Duitsland',
      data: [9.1, 8.6, 7.8, 8.1, 7.7],
      borderColor: '#6366f1',
      backgroundColor: '#6366f120',
    },
    {
      label: 'test',
      data: GET.length,
      borderColor: '#6366f6',
      backgroundColor: '#6366f134',
    }
  ],
}
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <div className="mb-8">
          <div className="flex items-start gap-6 mb-6">
            {/* SDG Icon */}
            <div
              className="w-24 h-24 rounded-xl flex items-center justify-center text-5xl flex-shrink-0"
              style={{ backgroundColor: sdg.color }}
            >
              {sdg.icon}
            </div>
            
            {/* SDG Info */}
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                SDG {sdg.number}: {sdg.title}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {sdg.description}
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
        <div className="mb-8">
          <Card>
            <CardContent className="p-8 text-center text-gray-500">
              <p>TODO: Implementeer KPI cards</p>
              <p className="text-sm mt-2">Toon 4 belangrijke statistieken met trends</p>
              <p className="text-sm mt-2">{}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filter Bar */}
        {/* TODO: Implementeer FilterBar component */}
        {/* <div className="mb-8">
          <FilterBar onFilterChange={setFilters} />
        </div> */}

        {/* Charts Section */}
        {/* TODO: Implementeer charts op basis van SDG nummer */}
        
        {/* Gebruik LineChart, BarChart, PieChart componenten */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-8 text-center text-gray-500">
              <p>TODO: Implementeer charts voor SDG {sdg.number}</p>
              <p className="text-sm mt-2">
                <LineChart data={lineChartData} />
              </p>
              <p className="text-xs mt-2">
                Data beschikbaar: {metrics.length} metrics
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Data Table */}
        {/* TODO: Implementeer data tabel met Table component */}
         <div className="mt-8">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Gegevenstabel</h3>
              {/* <Table
                data={filteredMetrics}
                columns={[
                  { key: 'country', label: 'Land' },
                  { key: 'year', label: 'Jaar' },
                  { key: 'metricKey', label: 'Metric' },
                  { 
                    key: 'value', 
                    label: 'Waarde',
                    render: (item) => formatMetricValue(item.value)
                  },
                  { key: 'source', label: 'Bron' },
                ]}
                enableExport
                exportFilename={`sdg-${sdg.number}-data.csv`}
              /> */}
            </CardContent>
          </Card>
        </div> 

        {/* Debug Info */}
        <div className="mt-8">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-2">Debug Info</h3>
              <p className="text-sm text-gray-600">
                Aantal metrics: {metrics.length}
              </p>
              <p className="text-sm text-gray-600">
                Gefilterde metrics: {filteredMetrics.length}
              </p>
              {metrics.length > 0 && (
                <>
                  <p className="text-sm text-gray-600 mt-2">
                 Eerste metric: {JSON.stringify(metrics[0])}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Beschikbare metric keys: {[...new Set(metrics.map(m => m.metricKey))].join(', ')}
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  )
}


