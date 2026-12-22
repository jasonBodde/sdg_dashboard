import { Select } from "@/components/ui/select"
import { LineChart } from '@/components/charts/LineChart'
import { prisma } from '@/lib/prisma'
import { BarChart } from '@/components/charts/BarChart'
import { Card, CardContent } from '@/components/ui/Card'
import { Kpi } from "@/components/ui/Kpi"
import { getSDGById, formatMetricValue } from '@/lib/data'
import { Button } from "@/components/ui/Button"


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

async function getSdgData(countryId: number){
 const sdgData = await prisma.sdgvalue.findMany( {
  where: {
    country_id: countryId,
    serie_id: 53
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


function prepareDataForGraph(sdgData: any[]){
  const labels : string[] = [];
  const values : number[] = [];

  sdgData.forEach((item) =>{
  labels.push(item.year !== null && item.year !== undefined ? item.year.toString() : '-1');
  values.push(item.value !== null && item.value !== undefined ? item.value.toNumber() : -1);
  })
  const data = {
    labels: labels,
    datasets: [{
      label: sdgData[0]?.sdgserie.description,
      data: values,
      backgroundColor: 'green',
      borderColor: 'black',
      borderWidth: 1
    }]
  }
  return data;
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
const optionArray = await getSdgCountriesAsOptions();
  const sdgDataSerie1 = await getSdgData(countryId);
  const sdgInfo = getSDGById(15)
  // const sdgDataSerie2 = await getSdgData(2);
  
  const dataForChart1 = prepareDataForGraph(sdgDataSerie1);
  const averageChart1 = computeAverage(dataForChart1.datasets[0]?.data as number[])
  const { last: lastValue1, previous: prevValue1 } = getLastAndPreviousValid(
    dataForChart1.datasets[0]?.data as number[]
  )
  const validValues1 = getValidNumbers(dataForChart1.datasets[0]?.data as number[])
  const { max: maxValue1, min: minValue1 } = computeMaxMin(validValues1)
  // const dataForChart2 = prepareDataForGraph(sdgDataSerie2);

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
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-md flex items-center justify-center text-3xl" style={{ background: sdgInfo?.color ?? '#eee' }}>
                  {sdgInfo?.icon ?? '🌐'}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {sdgInfo ? `${sdgInfo.number} — ${sdgInfo.title}` : 'SDG'}
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{sdgInfo?.description ?? ''}</p>
                </div>
              </div>
              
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Kpi title="Laatste waarde" value={lastValue1} previousValue={prevValue1} />
            <Kpi title="Vorige waarde" value={prevValue1} previousValue={prevValue1} />
            <Kpi title="Gemiddelde" value={averageChart1 !== null ? averageChart1.toFixed(2) : '0.00'} previousValue={prevValue1} />
            <Kpi title="Max / Min" value={maxValue1} previousValue={minValue1} />
          </div>
        </div>

        {/* Filter Bar */}
        {/* TODO: Implementeer FilterBar component */}
        <form method='GET'>
                  <Select id="countryId" name="countryId"
                  options={optionArray} ></Select>

                  <Button>Submit</Button>
             </form>     

        {/* Charts Section */}
        {/* TODO: Implementeer charts op basis van SDG nummer */}
        
        {/* Gebruik LineChart, BarChart, PieChart componenten */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-8 text-center text-gray-500">
              <p>TODO: Implementeer charts voor SDG </p>
              {/* Land: {sdgDataSerie1[0].sdgcountry?.name} */}
              <div className="text-sm mt-2">
                <BarChart data={dataForChart1} />
              </div>
              <p className="text-sm mt-2 font-medium text-gray-700 dark:text-gray-300">
                Gemiddelde: {averageChart1 !== null ? averageChart1.toFixed(2) : 'n.v.t.'}
              </p>
              <div>
                <LineChart data={dataForChart1} />
              </div>
              <p className="text-xs mt-2">
                Data beschikbaar:  metrics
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
