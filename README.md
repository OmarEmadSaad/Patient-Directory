# Patient Directory - Next.js Application

A comprehensive patient management system built with Next.js 15, TypeScript, and TailwindCSS.

## Features

- **Dual View Modes**: Switch between Card View and Table View
- **Advanced Search**: Search across patient names, medical issues, and contact information
- **Smart Filtering**: Filter by medical issues with visual indicators
- **Flexible Sorting**: Sort by name, age, or medical issue in ascending/descending order
- **Pagination**: Efficient data loading with customizable page sizes
- **Responsive Design**: Optimized for all device sizes
- **Loading States**: Skeleton loaders for better user experience
- **Error Handling**: Comprehensive error handling with user feedback

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## Project Structure

```
my-assignment/
├── app/
│   ├── api/
│   │   └── data/
│   │       └── route.ts          # API endpoint
│   ├── components/
│   │   ├── CardView.tsx          # Card layout component
│   │   ├── RowView.tsx           # Table layout component
│   │   ├── SearchBar.tsx         # Search functionality
│   │   ├── Filters.tsx           # Filter controls
│   │   ├── Pagination.tsx        # Pagination component
│   │   └── Loader.tsx            # Loading skeletons
│   ├── (views)/
│   │   ├── card/
│   │   │   └── page.tsx          # Card view page
│   │   └── row/
│   │       └── page.tsx          # Table view page
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home redirect
├── public/
│   └── data.json                 # Patient data
├── utils/
│   └── types.ts                  # TypeScript definitions
└── components/ui/                # shadcn/ui components
```

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run the development server**:

   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## API Endpoints

### GET /api/data

Fetches patient data with support for:

**Query Parameters:**

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term for filtering
- `medicalIssue` - Filter by specific medical issue
- `sortBy` - Sort field (patient_name, age, medical_issue)
- `sortOrder` - Sort direction (asc, desc)
- `minAge` - Minimum age filter
- `maxAge` - Maximum age filter

**Response:**

```json
{
  "patients": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 10,
    "totalItems": 100,
    "itemsPerPage": 10
  }
}
```

## Data Structure

Each patient record contains:

```typescript
interface Patient {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string | null;
  contact: Contact[];
  medical_issue: string;
}

interface Contact {
  address: string | null;
  number: string | null;
  email: string | null;
}
```

## Data Notes

- **Image Quality / Availability**: All patient photos may be missing, broken, or of low quality. The UI gracefully handles missing images by showing a placeholder image.

## Features in Detail

### Search Functionality

- Real-time search with 300ms debouncing
- Searches across patient names, medical issues, and contact information
- Case-insensitive matching

### Filtering System

- Filter by medical issues with dropdown selection
- Visual filter indicators with removal options
- Age range filtering support

### Sorting Options

- Sort by patient name (alphabetical)
- Sort by age (numerical)
- Sort by medical issue (alphabetical)
- Ascending/descending order support

### View Modes

- **Card View**: Grid layout with detailed patient cards
- **Table View**: Compact tabular format for quick scanning

### Responsive Design

- Mobile-first approach
- Adaptive grid layouts
- Touch-friendly interface elements

## Deployment

The application is configured for static export and can be deployed to:

- Vercel (recommended)
- Netlify
- Any static hosting service

Build command:

```bash
npm run build
```

## Performance Optimizations

- Debounced search to reduce API calls
- Pagination to limit data transfer
- Skeleton loading states
- Optimized re-renders with React hooks
- Static export for faster loading

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
