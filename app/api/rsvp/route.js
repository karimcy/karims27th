import { NextResponse } from 'next/server'

// Try to import database functions, fallback to mock if not available
let saveRSVP, getAllRSVPs, getRSVPStats
try {
  const db = require('../../../lib/db')
  saveRSVP = db.saveRSVP
  getAllRSVPs = db.getAllRSVPs
  getRSVPStats = db.getRSVPStats
} catch (e) {
  // Fallback for serverless environments (like Vercel preview)
  console.log('Database not available, using mock responses')
  saveRSVP = (data) => ({ lastInsertRowid: Date.now() })
  getAllRSVPs = () => []
  getRSVPStats = () => ({ attending: 0, playing: 0, notAttending: 0, plusOnes: 0, total: 0 })
}

export async function POST(request) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.isAttending) {
      return NextResponse.json(
        { error: 'Name and attendance status are required' },
        { status: 400 }
      )
    }

    // Log the RSVP (for preview/debugging)
    console.log('RSVP received:', body)

    // Save the RSVP to the database (or mock)
    const result = saveRSVP(body)

    return NextResponse.json(
      {
        success: true,
        message: 'RSVP saved successfully',
        id: result.lastInsertRowid
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error saving RSVP:', error)
    return NextResponse.json(
      { error: 'Failed to save RSVP' },
      { status: 500 }
    )
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const action = searchParams.get('action')

    if (action === 'stats') {
      const stats = getRSVPStats()
      return NextResponse.json({ stats }, { status: 200 })
    } else {
      const rsvps = getAllRSVPs()
      return NextResponse.json({ rsvps }, { status: 200 })
    }
  } catch (error) {
    console.error('Error fetching RSVPs:', error)
    return NextResponse.json(
      { error: 'Failed to fetch RSVPs' },
      { status: 500 }
    )
  }
}
