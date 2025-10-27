# AMP CCHC Public User Wireframe

This is an interactive wireframe for the Public User section of the AMP CCHC platform, built with Next.js and Tailwind CSS.

## Features

### Pages Implemented
- **Landing Page** (`/`) - Hero section, about content, announcements, and CTA sections
- **Assets Page** (`/assets`) - Search/filter functionality, dual list/map view, asset cards
- **Login Page** (`/login`) - Login/register forms with visual design section

### Interactive Elements
- ✅ Navigation links between pages
- ✅ CTA buttons that navigate to appropriate pages
- ✅ Logo click returns to landing page
- ✅ Login button redirects to assets page (demo functionality)
- ✅ Search and filter functionality on assets page
- ✅ View toggle (List/Map/Both) on assets page

### Components
- **Header** - Logo, navigation, login button
- **Footer** - Essential links and contact information
- **AssetCard** - Asset display with title, category, and description

## Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd /Users/djepi/Desktop/AMP_CCHC/WIRFRAME/Public_User/public-user-wireframe
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing Page
│   ├── assets/
│   │   └── page.tsx          # Assets Page
│   └── login/
│       └── page.tsx          # Login Page
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Footer component
│   └── AssetCard.tsx         # Asset display card
└── ...
```

## Design System

### Colors
- **Primary**: Black (#000000)
- **Background**: White (#FFFFFF)
- **Secondary**: Gray shades (#F9FAFB, #6B7280, #374151)
- **Borders**: Light gray (#D1D5DB)

### Typography
- **Headings**: Bold, black text
- **Body**: Regular weight, gray text
- **Buttons**: Medium weight, white text on black background

### Layout
- **Max Width**: 7xl (1280px)
- **Padding**: 6 (24px) on mobile, responsive on larger screens
- **Grid**: Responsive grid system using Tailwind CSS

## Wireframe Features

### Landing Page
- Hero section with placeholder image
- About section with key features
- Participation section with 3-step process
- Announcements carousel (3 items)
- Call-to-action section
- Consistent header and footer

### Assets Page
- Search bar with keyword filtering
- Category dropdown filter
- View toggle (List/Map/Both)
- Result count display
- Dual view layout (list + map)
- Asset cards with mock data
- Advertisement section

### Login Page
- Toggle between login and register forms
- Visual design section with AMP concept
- Form validation placeholders
- Demo login button for wireframe purposes

## Mock Data

The wireframe includes mock data for:
- 6 sample assets across different categories
- 5 asset categories (Healthcare, Recreation, Social Services, Education, Environment)
- 3 announcement items
- Community partnership logos

## Navigation Flow

1. **Landing Page** → Browse Assets button → **Assets Page**
2. **Landing Page** → Register Now button → **Login Page**
3. **Header** → Login button → **Assets Page** (demo)
4. **Header** → Logo click → **Landing Page**
5. **Header** → Navigation links → Respective pages

## Development Notes

- Built with Next.js 14 and App Router
- Styled with Tailwind CSS
- TypeScript for type safety
- Responsive design (mobile-first)
- Client-side navigation with Next.js router
- Placeholder content using Lorem Ipsum
- Simple gray-scale color scheme for wireframe clarity

## Future Enhancements

- Real Google Maps integration
- Form validation implementation
- User authentication system
- Database integration
- Image upload functionality
- Advanced search filters
- Pagination for asset lists
- Real-time updates

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This is a wireframe prototype for the AMP CCHC platform.