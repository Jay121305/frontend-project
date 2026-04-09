# 🗓️ Interactive Wall Calendar Component

A polished, interactive React/Next.js calendar component inspired by physical wall calendars. Features a beautiful hero image for each month, date range selection, integrated notes system, and fully responsive design.

![Wall Calendar Preview](https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80)

## ✨ Features

### Core Features
- **📅 Wall Calendar Aesthetic**: Beautiful hero images for each month with a physical calendar feel
- **🎯 Date Range Selector**: Click to select start and end dates with visual feedback
- **📝 Integrated Notes**: Add, edit, and delete notes with optional date range attachment
- **📱 Fully Responsive**: Seamless experience from mobile to desktop

### Creative Extras
- **🔄 Flip Animation**: Smooth page-flip effect when navigating months
- **🎨 Dynamic Theming**: Accent colors change based on the month's image
- **🌓 Dark Mode**: Light/Dark/Auto theme switching with system preference detection
- **🏖️ Holiday Markers**: Visual indicators for public holidays and observances
- **💾 Local Persistence**: Notes are saved to localStorage automatically
- **🎭 Note Customization**: 8 color options for organizing notes
- **✨ Micro-interactions**: Smooth animations throughout using Framer Motion

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/wall-calendar.git
cd wall-calendar
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎮 How to Use

### Date Selection
1. **Single Date**: Click on any date to select it
2. **Date Range**: Click a start date, then click an end date
3. **New Selection**: Click any date after a complete selection to start over
4. **Clear Selection**: Use the × button in the toolbar

### Notes
1. **Add a Note**: Type in the input field and click "Add Note"
2. **Attach to Dates**: Check "Attach to selected dates" before adding
3. **Edit a Note**: Click the edit icon on any note
4. **Change Color**: Click color dots to change note background
5. **Delete**: Click the trash icon to remove a note
6. **Filter**: Use tabs to view all notes or notes for selected dates

### Navigation
- **Previous/Next Month**: Click arrow buttons on the image
- **Theme Toggle**: Click Sun/Moon/Monitor icon in toolbar

## 🏗️ Project Structure

```
wall-calendar/
├── app/
│   ├── components/
│   │   ├── CalendarGrid.tsx    # Date grid with selection logic
│   │   ├── CalendarHeader.tsx  # Hero image with month title
│   │   ├── NotesSection.tsx    # Notes panel with CRUD
│   │   ├── Toolbar.tsx         # Theme toggle & selection info
│   │   └── WallCalendar.tsx    # Main component orchestrator
│   ├── hooks/
│   │   ├── useNotes.ts         # Notes state & localStorage
│   │   └── useTheme.ts         # Theme management
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   ├── utils/
│   │   ├── constants.ts        # Images, holidays, colors
│   │   └── dateUtils.ts        # Date manipulation helpers
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main page
├── public/
│   └── images/                 # Static assets
├── package.json
└── README.md
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Date Utils**: [date-fns](https://date-fns.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🎨 Design Decisions

### Why This Architecture?
- **Component Composition**: Each component has a single responsibility
- **Custom Hooks**: State logic is extracted for reusability and testing
- **TypeScript**: Full type safety throughout the application
- **Client Components**: Explicit 'use client' for interactive features

### Why These Libraries?
- **Framer Motion**: Production-ready animations with excellent DX
- **date-fns**: Tree-shakeable, immutable date operations
- **Lucide**: Consistent, lightweight icon set

### Responsive Strategy
- **Mobile First**: Base styles for mobile, enhanced for larger screens
- **Breakpoints**: `lg:` (1024px) for desktop layout switch
- **Touch Friendly**: Larger tap targets, appropriate spacing

## 📦 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Other Platforms
```bash
npm run build
npm run start
```

The app exports as a static site by default. For other platforms like Netlify or GitHub Pages:

```bash
npm run build
# Output in .next/ folder
```

## 🔧 Customization

### Adding More Holidays
Edit `app/utils/constants.ts`:
```typescript
export const holidays2026: Holiday[] = [
  { date: '2026-01-01', name: "New Year's Day", type: 'public' },
  // Add more...
];
```

### Changing Month Images
Edit `app/utils/constants.ts`:
```typescript
export const monthImages: Record<number, MonthImage> = {
  0: { // January
    url: 'your-image-url',
    alt: 'Description',
    photographer: 'Credit',
    theme: 'light',
    accentColor: '#4a90a4',
  },
  // ...
};
```

### Custom Note Colors
Edit `app/utils/constants.ts`:
```typescript
export const noteColors = [
  '#fef3c7', // amber
  '#dbeafe', // blue
  // Add more...
];
```

## 📄 License

MIT License - feel free to use for personal and commercial projects.

## 🙏 Acknowledgments

- Images from [Unsplash](https://unsplash.com/)
- Icons from [Lucide](https://lucide.dev/)
- Inspired by traditional wall calendars

---

Built with ❤️ for the Frontend Engineering Challenge
