import { type NextRequest, NextResponse } from 'next/server'

const BACKEND_BASE = 'https://api.epcsecure.in/api/v1'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ action: string }> },
) {
  const { action } = await params

  const apiKey = process.env.FRONTEND_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { status: false, message: 'Server configuration error' },
      { status: 500 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ status: false, message: 'Invalid request body' }, { status: 400 })
  }

  const upstream = await fetch(`${BACKEND_BASE}/forms/${action}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-API-KEY': apiKey,
    },
    body: JSON.stringify(body),
    cache: 'no-store',
  })

  const data = await upstream.json()
  return NextResponse.json(data, { status: upstream.status })
}
