const Database = require('better-sqlite3')
const path = require('path')

let db = null

function getDatabase() {
  if (!db) {
    const dbPath = path.join(process.cwd(), 'rsvps.db')
    db = new Database(dbPath)

    // Create the RSVPs table if it doesn't exist
    db.exec(`
      CREATE TABLE IF NOT EXISTS rsvps (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        is_attending TEXT NOT NULL,
        has_plus_ones TEXT,
        plus_one_name TEXT,
        wants_to_play TEXT,
        skill_level INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)
  }

  return db
}

function saveRSVP(rsvpData) {
  const db = getDatabase()

  const stmt = db.prepare(`
    INSERT INTO rsvps (
      name,
      is_attending,
      has_plus_ones,
      plus_one_name,
      wants_to_play,
      skill_level
    ) VALUES (?, ?, ?, ?, ?, ?)
  `)

  const result = stmt.run(
    rsvpData.name,
    rsvpData.isAttending,
    rsvpData.hasPlusOnes || null,
    rsvpData.plusOneName || null,
    rsvpData.wantsToPlay || null,
    rsvpData.skillLevel || null
  )

  return result
}

function getAllRSVPs() {
  const db = getDatabase()
  const stmt = db.prepare('SELECT * FROM rsvps ORDER BY created_at DESC')
  return stmt.all()
}

function getRSVPStats() {
  const db = getDatabase()

  const attendingCount = db.prepare(
    "SELECT COUNT(*) as count FROM rsvps WHERE is_attending = 'yes'"
  ).get().count

  const playingCount = db.prepare(
    "SELECT COUNT(*) as count FROM rsvps WHERE wants_to_play = 'yes'"
  ).get().count

  const notAttendingCount = db.prepare(
    "SELECT COUNT(*) as count FROM rsvps WHERE is_attending = 'no'"
  ).get().count

  const plusOnesCount = db.prepare(
    "SELECT COUNT(*) as count FROM rsvps WHERE has_plus_ones = 'yes'"
  ).get().count

  return {
    attending: attendingCount,
    playing: playingCount,
    notAttending: notAttendingCount,
    plusOnes: plusOnesCount,
    total: attendingCount + notAttendingCount
  }
}

module.exports = {
  getDatabase,
  saveRSVP,
  getAllRSVPs,
  getRSVPStats
}
