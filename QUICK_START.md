# 🚀 Quick Start Guide

## Getting Started in 3 Steps

### 1. Start the Development Server

```bash
cd paddle-invite
npm run dev
```

Visit: **http://localhost:3000**

### 2. Customize Your Invite

#### Location (Already Set!)
The map is already configured with Green Padel Club's exact location:
- **Address:** Potamias Street 157, Germasogeia, Limassol, Cyprus
- **Coordinates:** 34.7069, 33.0756
- Includes real photos from the club's facilities

#### Add Your Photos

1. Place your images in `/public/images/`
2. Update `/app/page.js`:
   - Birthday photo: Around line 115
   - Club photos: Around lines 160-170

Example:
```jsx
<Image
  src="/images/birthday-photo.jpg"
  alt="Birthday"
  width={400}
  height={300}
  className="rounded-lg"
/>
```

#### Customize Event Text

All event details are in `/app/page.js`. Just search and replace:
- "Saturday, January 10th, 2026" → Your date
- "2:00 PM - 5:30 PM" → Your time
- "Green Paddle Club" → Your venue
- "27" → Your age
- "Cyprus" → Your location

### 3. View RSVPs

Admin Dashboard: **http://localhost:3000/admin**

See all responses, stats, and player information.

## Testing the RSVP Form

1. Fill out the form on the home page
2. Click "Submit RSVP"
3. Go to `/admin` to see your test submission
4. The database file `rsvps.db` will be created automatically

## Next Steps

### For Local Sharing
Share the network URL (shown when you run `npm run dev`) with guests on the same WiFi.

### For Online Deployment

**Option 1: Vercel (Free & Easy)**
```bash
npm install -g vercel
vercel
```

**Option 2: Traditional Server**
```bash
npm run build
npm start
```

Then deploy to your hosting provider.

## Important Files

- `/app/page.js` - Main invite page (customize here!)
- `/app/components/MapComponent.js` - Map settings
- `/app/admin/page.js` - Admin dashboard
- `/lib/db.js` - Database functions
- `rsvps.db` - Your RSVP data (created automatically)

## Tips

✅ **Do:**
- Test the form yourself first
- Check the admin page to verify it's working
- Update the map coordinates for accuracy
- Add your photos before sharing

❌ **Don't:**
- Delete the `node_modules` folder
- Edit files while server is running (it auto-reloads)
- Forget to backup `rsvps.db` before deploying

## Need Help?

1. Check the main README.md for detailed docs
2. Look at the browser console (F12) for errors
3. Make sure Node.js 18+ is installed
4. Try `npm install` again if something's broken

---

**Have an amazing birthday celebration! 🎉🎾**
