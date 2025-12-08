# Building Code Academy - Waitlist Page

A beautiful coming soon / waitlist landing page for Building Code Academy.

## Features

- 🎨 **Matches MVP Theme** - Same indigo/blue gradient design language
- 📧 **Email Collection** - Captures name & email
- 📬 **Resend Integration** - Emails you each signup immediately
- 🚀 **Fast & Responsive** - Built with Next.js 14 & Tailwind CSS
- ✨ **Animations** - Smooth, professional transitions

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create `.env.local`:

```env
RESEND_API_KEY=re_your_actual_api_key
WAITLIST_EMAIL=your-email@example.com
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push to GitHub
2. Import to Vercel
3. Add environment variables:
   - `RESEND_API_KEY`
   - `WAITLIST_EMAIL`
4. Deploy!

## Domain Setup

Deploy to `buildingcode.academy`:

1. In Vercel → Settings → Domains
2. Add `buildingcode.academy`
3. Configure DNS as instructed by Vercel

## What Happens When Someone Signs Up?

1. User fills in name & email
2. API sends you an email via Resend with their info
3. You receive a formatted email with:
   - Contact details
   - Timestamp
   - Ready to add to your CRM/spreadsheet

## Links

- **Waitlist:** buildingcode.academy
- **MVP:** mvp.buildingcode.academy
- **GitHub:** github.com/thesmokecurtainguy/buildingcode-waitlist

