# 🎾 Paddle Tournament Birthday Invite

A beautiful, responsive web invite for a 27th birthday paddle tournament at Green Padel Club in Limassol, Cyprus.

## Features

- 🎨 Beautiful, responsive design that works seamlessly on mobile and desktop
- 🗺️ Interactive map with exact location (Potamias Street 157, Germasogeia, Limassol)
- 🏟️ Real photos from Green Padel Club's facilities
- 📝 RSVP form with all necessary questions
- 💾 SQLite database for storing responses
- 📊 Admin dashboard to view all RSVPs and statistics
- 🎯 Simple and lightweight - no unnecessary complexity

## Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd paddle-invite
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and visit:
   - Main invite: [http://localhost:3000](http://localhost:3000)
   - Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

## Customization

### Adding Your Photos

Replace the placeholder images in the main page:

1. Add your photos to `/public/images/`
2. Update the image placeholders in `/app/page.js` to use your images
3. For the birthday photo, replace the placeholder at line ~115
4. For club photos, replace the placeholders at lines ~160-170

### Location Information

The map is already configured with the exact location of Green Padel Club:

- **Address:** Potamias Street 157, Germasogeia 4045, Limassol, Cyprus
- **Coordinates:** 34.7069, 33.0756
- **Website:** [greenpadelclub.com](https://greenpadelclub.com)

The map will display the correct location and includes a link to open in Google Maps.

### Customizing Event Details

Update event details in `/app/page.js`:

- Date: Line ~92
- Time: Line ~102
- Location: Line ~112
- Any other text content throughout the page

## Database

The app uses SQLite to store RSVPs. The database file (`rsvps.db`) will be automatically created in the root directory when the first RSVP is submitted.

### Viewing RSVPs

Access the admin dashboard at `/admin` to view:
- All RSVP submissions
- Total responses
- Number of attendees
- Number of players
- Plus ones count

### Backing Up Data

To backup your RSVPs:
```bash
cp rsvps.db rsvps-backup.db
```

## Deployment

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

**Note:** Vercel's serverless functions may have limitations with SQLite. For production, consider using a hosted database like:
- Vercel Postgres
- PlanetScale
- Supabase

### Option 2: Traditional Hosting

1. Build the app:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

3. Deploy to your preferred hosting service (DigitalOcean, AWS, etc.)

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Maps:** React-Leaflet + OpenStreetMap
- **Database:** SQLite (better-sqlite3)
- **UI:** Responsive, mobile-first design

## File Structure

```
paddle-invite/
├── app/
│   ├── api/
│   │   └── rsvp/
│   │       └── route.js       # API endpoint for RSVPs
│   ├── admin/
│   │   └── page.js            # Admin dashboard
│   ├── components/
│   │   └── MapComponent.js    # Interactive map
│   ├── layout.js              # Root layout
│   ├── page.js                # Main invite page
│   └── globals.css            # Global styles
├── lib/
│   └── db.js                  # Database functions
├── public/
│   └── images/                # Place your images here
├── package.json
└── README.md
```

## RSVP Form Fields

The form collects:
1. Name (required)
2. Are you coming? (required)
3. Are you bringing +1s?
4. +1's name (if applicable)
5. Do you want to play paddle?
6. Skill level (1-10 scale, if playing)

## Troubleshooting

### Map not showing
- Check browser console for errors
- Ensure you're connected to the internet (for tile loading)
- Verify react-leaflet and leaflet are installed

### Database errors
- Ensure write permissions in the project directory
- Check that better-sqlite3 installed correctly
- Try deleting `rsvps.db` and restarting the server

### Styling issues
- Run `npm run dev` to ensure Tailwind is compiling
- Clear browser cache
- Check that globals.css is imported in layout.js

## Support

For any issues or questions, please reach out to the host!

## License

Personal use for the birthday event.

---

Made with ❤️ for an amazing 27th birthday celebration! 🎉
