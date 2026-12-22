import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

// TODO: Definieer validation schema voor query parameters
const querySchema = z.object({ 
  sdgNumber: z.coerce.number().int().min(1).max(17).optional(),
  country: z.string().optional(),
  from: z.coerce.number().int().min(1900).max(2100).optional(),
  to: z.coerce.number().int().min(1900).max(2100).optional(),
})
 
export async function GET(request: NextRequest) {
  try {
    // TODO: Haal query parameters op
    const searchParams = request.nextUrl.searchParams
    const sdgNumber = searchParams.get('sdgNumber')
    const country = searchParams.get('country')
    const from = searchParams.get('from')
    const to = searchParams.get('to')

    // TODO: Valideer parameters met Zod
    // const validated = querySchema.safeParse({ ... })

    // sdgNumber: sdgNumber, country: country, from: from, to: to
    // ...searchParams
    const validated = querySchema.safeParse({searchParams})
    if (!validated.success) {
      return NextResponse.json(
        { error: 'Invalid parameters' },
        { status: 400 }
      )
    }

    // TODO: Bouw Prisma where clause
    // const whereClause: any = {}
    // if (validated.data.goal) whereClause.sdgNumber = validated.data.goal
    // ... etc

    const whereClause: any = {}
    if (validated.data.sdgNumber) {
      whereClause.sdgNumber = validated.data.sdgNumber
    }
    if (validated.data.country) {
      whereClause.country = validated.data.country
    }
    if (validated.data.from || validated.data.to) {
      whereClause.year = {}
      if (validated.data.from) whereClause.year.gte = validated.data.from
      if (validated.data.to) whereClause.year.lte = validated.data.to
    }

    // TODO: Query database
    // const metrics = await prisma.sdgMetric.findMany({
    //   where: whereClause,
    //   orderBy: [{ year: 'asc' }, { country: 'asc' }],
    // })
    const metrics = await prisma.sdgMetric.findMany({
      where: whereClause,
      orderBy: [{ year: 'asc' }, { country: 'asc' }],
    })

    // TODO: Return response
    return NextResponse.json({
      success: true,
      message: 'TODO: Implementeer GET /api/sdg endpoint',
      count: metrics.length,
      filters: validated.data,
      data: metrics,
    })
  } catch (error) {
    console.error('Error fetching SDG data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}


