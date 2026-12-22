import { getData } from "@/app/utils/api"
import { LineChart } from '@/components/charts/LineChart'
import { prisma } from '@/lib/prisma'
import { BarChart } from '@/components/charts/BarChart'
import { Card, CardContent } from '@/components/ui/Card'
import { SDGInfo, SDGMetric } from '@/lib/types'
import React from 'react'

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


// async function getSdgData(){
//  const sdgData = await prisma.sdgvalue.findMany( {
//   where: {
//     country_id: 130,
//     serie_id: 12
//   },
//   include: {
//     sdgserie: true,
//     sdgcountry: true
//   },
//   orderBy:{
//     year: 'asc'
//   }});
//   console.log(sdgData)
//   return sdgData;
// }

// export default async function DashboardPage(){
//   const sdgData = await getSdgData();
//   const labels : string[] = [];
//   const values : number[] = [];

//   sdgData.forEach((item) =>{
//   labels.push(item.year ? item.year?.toString() : '-1');
//   values.push(item.value ? item.value.toNumber() : -1);
//   })

//   const data = {
//     labels: labels,
//     datasets: [{
//       label: sdgData[0].sdgserie?.description,
//       data: values,
//       backgroundColor: 'yellow',
//       borderColor: 'black',
//       borderWidth: 1
//     }]
//   }
//   return (
//     <div>
//       <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
//         {/* Hero Section */}
//         <div className="mb-8">
//           <div className="flex items-start gap-6 mb-6">
//             {/* SDG Icon */}
//             <div
//               className="w-24 h-24 rounded-xl flex items-center justify-center text-5xl flex-shrink-0"
              
//             >
             
//             </div>
            
//             {/* SDG Info */}
//             <div className="flex-1">
//               <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
//                 SDG 
//               </h1>
//               <p className="text-lg text-gray-600 dark:text-gray-400">
                
//               </p>
              
//               {/* TODO (Optioneel): Voeg favoriet knop toe bij authenticatie */}
//               {/* {isAuthenticated && (
//                 <Button onClick={handleToggleFavorite}>
//                   {isFavorite ? '⭐ Favoriet' : '☆ Toevoegen'}
//                 </Button>
//               )} */}
//             </div>
//           </div>
//         </div>

//         {/* KPI Section */}
//         {/* TODO: Implementeer KPI cards */}
//         {/* Hint: Gebruik de KPI component uit components/ui/KPI.tsx */}
//         {/* Bereken: laatste jaar, vorig jaar, trend */}
//         <div className="mb-8">
//           <Card>
//             <CardContent className="p-8 text-center text-gray-500">
//               <p>TODO: Implementeer KPI cards</p>
//               <p className="text-sm mt-2">Toon 4 belangrijke statistieken met trends</p>
//               <p className="text-sm mt-2">{}</p>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Filter Bar */}
//         {/* TODO: Implementeer FilterBar component */}
//         {/* <div className="mb-8">
//           <FilterBar onFilterChange={setFilters} />
//         </div> */}

//         {/* Charts Section */}
//         {/* TODO: Implementeer charts op basis van SDG nummer */}
        
//         {/* Gebruik LineChart, BarChart, PieChart componenten */}
//         <div className="mb-8">
//           <Card>
//             <CardContent className="p-8 text-center text-gray-500">
//               <p>TODO: Implementeer charts voor SDG </p>
//               <p className="text-sm mt-2">
//                 <BarChart data={data} />
//               </p>
//               <p>
//                 <LineChart data={data} />
//               </p>
//               <p className="text-xs mt-2">
//                 Data beschikbaar:  metrics
//               </p>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Data Table */}
//         {/* TODO: Implementeer data tabel met Table component */}
//          <div className="mt-8">
//           <Card>
//             <CardContent className="p-6">
//               <h3 className="text-xl font-semibold mb-4">Gegevenstabel</h3>
//               {/* <Table
//                 data={filteredMetrics}
//                 columns={[
//                   { key: 'country', label: 'Land' },
//                   { key: 'year', label: 'Jaar' },
//                   { key: 'metricKey', label: 'Metric' },
//                   { 
//                     key: 'value', 
//                     label: 'Waarde',
//                     render: (item) => formatMetricValue(item.value)
//                   },
//                   { key: 'source', label: 'Bron' },
//                 ]}
//                 enableExport
//                 exportFilename={`sdg-${sdg.number}-data.csv`}
//               /> */}
//             </CardContent>
//           </Card>
//         </div> 

//         {/* Debug Info */}
//         <div className="mt-8">
//           <Card>
//             <CardContent className="p-6">
//               <h3 className="text-lg font-semibold mb-2">Debug Info</h3>
//               <p className="text-sm text-gray-600">
//                 Aantal metrics: 
//               </p>
//               <p className="text-sm text-gray-600">
//                 Gefilterde metrics: 
//               </p>
//             </CardContent>
//           </Card>
//         </div>

//       </div>
//     </div>
//       {/* <div>
//           <h1>Data for {sdgData[0].sdgcountry?.name}</h1>
//           <BarChart data={data}></BarChart>
//       </div>
//       <div className="mb-8">
//           <Card>
//             <CardContent className="p-8 text-center text-gray-500">
//               <p>TODO: Implementeer charts voor SDG</p>
//               <p className="text-sm mt-2">
//                 <LineChart data={data} />
//               </p>
//               <p className="text-xs mt-2">
//                 Data beschikbaar: metrics
//               </p>
//             </CardContent>
//           </Card>
//         </div> */}
//     </div>
//   )
// }

