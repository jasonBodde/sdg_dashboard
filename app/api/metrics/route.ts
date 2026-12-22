import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

// TODO: Definieer validation schemas
// const querySchema = z.object({ ... })
// const createMetricSchema = z.object({ ... })

const querySchema = z.object({ 
  goal: z.coerce.number().int().min(1).max(17).optional(),
  metricKey: z.string().optional(),
})

const createMetricSchema = z.object({
  sdgNumber: z.number().int().min(1).max(17),
  country: z.string().min(1),
  year: z.number().int().min(1900).max(2100),
  metricKey: z.string().min(1),
  value: z.number().nullable(),
  source: z.string().optional(),
})

export async function GET(request: NextRequest) {
  try {
    // TODO: Implementeer GET endpoint
    // Haal query parameters op (goal, metricKey)
    // Valideer
    // Query database
    // Return data
    const searchParams = request.nextUrl.searchParams
    const goal = searchParams.get('goal')
    const metricKey = searchParams.get('metricKey')

    // goal: goal, metricKey: metricKey
    // ...createMetricSchema
    const validated = querySchema.safeParse({ ...createMetricSchema})
    if (!validated.success) {
      return NextResponse.json(
        { error: 'Invalid parameters' },
        { status: 400 }
      )
    }

    const whereClause: any = {}
      if (validated.data.goal) {
        whereClause.sdgNumber = validated.data.goal
      }
      if (validated.data.metricKey) {
        whereClause.metricKey = validated.data.metricKey
      }
    

      const metrics = await prisma.sdgMetric.findMany({
        where: whereClause,
        orderBy: [{ year: 'asc' }, { country: 'asc' }],
      })

    return NextResponse.json({
      success: true,
      count: metrics.length,
      filters: validated.data,
      data: metrics,
    })
  } catch (error) {
    console.error('Error fetching metrics:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // TODO: Implementeer POST endpoint
    // Lees request body
    // Valideer met Zod
    // Maak metric aan in database
    // Return created metric

    const body = await request.json()
    const validated = createMetricSchema.safeParse(body)

    if (!validated.success) {
      return NextResponse.json(
        { error: 'Invalid data' },
        { status: 400 }
      )
    }

    const metric = await prisma.sdgMetric.create({
        data: validated.data,
      })

      return NextResponse.json(
        { success: true, data: metric },
        { status: 201 }
      )

    // Optioneel: Check authenticatie
    // const session = await auth()
    // if (!session?.user) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }

    // return NextResponse.json({
    //   success: true,
    //   message: 'TODO: Implementeer POST /api/metrics endpoint',
    // }, { status: 201 })
  } catch (error) {
    console.error('Error creating metric:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}


