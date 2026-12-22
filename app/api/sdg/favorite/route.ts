import { NextResponse } from 'next/server'

// In-memory store for favorites (dev only)
const favorites = new Map<number, boolean>()

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const sdgNumber = Number(body.sdgNumber)
    const fav = Boolean(body.favorite)
    if (Number.isNaN(sdgNumber)) return NextResponse.json({ error: 'invalid sdgNumber' }, { status: 400 })
    favorites.set(sdgNumber, fav)
    return NextResponse.json({ ok: true, sdgNumber, favorite: fav })
  } catch (err) {
    return NextResponse.json({ error: 'invalid request' }, { status: 400 })
  }
}

export async function GET() {
  // return current map as object
  const obj: Record<string, boolean> = {}
  for (const [k, v] of favorites.entries()) obj[String(k)] = v
  return NextResponse.json({ favorites: obj })
}
