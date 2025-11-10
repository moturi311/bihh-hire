# Bihh Hire - Vehicle Rental Platform

A modern, mobile-first vehicle rental platform built with React, TypeScript, and Tailwind CSS.

## Features

### User Pages
1. **Splash Screen** - Brand introduction with auto-redirect
2. **Home/Discover** - Search vehicles, browse categories, featured carousel
3. **Search Results** - Filter vehicles with map/list toggle
4. **Vehicle Detail** - Complete vehicle info with image carousel
5. **Booking Step 1** - Choose duration, location, and extras
6. **Booking Step 2** - Price summary and confirmation
7. **Payment** - M-Pesa, Card, or Cash on Pickup
8. **My Bookings** - View upcoming and past bookings
9. **Booking Detail** - Timeline, status, and actions
10. **Profile & Documents** - Manage profile, upload documents, payment methods
11. **Reviews & History** - Leave reviews for completed trips

### Admin Pages
12. **Admin Dashboard** - KPIs, recent bookings, charts
13. **Admin Vehicles** - CRUD operations for vehicles
14. **Admin Bookings** - Manage all bookings, assign drivers
15. **Support/FAQ** - FAQ accordion and contact form

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
bihh/
├── src/
│   ├── components/      # Reusable components (Button, Card, Input, Layout)
│   ├── pages/          # All 15 pages
│   ├── App.tsx         # Main app with routing
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles with Tailwind
├── public/             # Static assets
├── index.html          # HTML template
└── package.json        # Dependencies
```

## Key Features

- ✅ Mobile-first responsive design
- ✅ Dynamic filtering and search
- ✅ Real-time price calculations
- ✅ Interactive carousels and galleries
- ✅ Form validation
- ✅ Status badges and timelines
- ✅ Modal dialogs
- ✅ Tab navigation
- ✅ Accordion FAQs

## Next Steps

1. Connect to backend API
2. Implement authentication
3. Add real map integration (Google Maps/Mapbox)
4. Add image upload functionality
5. Implement payment gateway integration
6. Add real-time notifications

## Notes

- All pages are fully functional with mock data
- Authentication/sign-up is excluded as requested
- Dynamic elements are implemented with state management
- All buttons and interactions are wired up (ready for backend integration)

