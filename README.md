# Formula 1 Circuit & Telemetry Analysis

A comprehensive, interactive website analyzing F1 circuits and vehicle engineering components, built with modern web technologies.

## Project Overview

This project is a technical deep-dive into Formula 1 engineering excellence, featuring:

- **15 F1 Circuits** with detailed technical specifications
- **15 Telemetry & Aerodynamics Components** with engineering specs
- **Live Race Schedule** from the Ergast F1 API
- **Interactive Modals** displaying circuit and component details
- **Responsive Design** optimized for mobile, tablet, and desktop
- **Advanced Filtering & Search** for easy content navigation

## Technologies Used

### Frontend Stack
- **HTML5** - Semantic markup
- **CSS3** - Hand-written responsive styling with Flexbox
- **Bootstrap 5** - Component library and grid system
- **JavaScript (ES6)** - Class-based architecture

### APIs & Data
- **Ergast F1 API** - Real-time race schedules
- **Custom Data** - 15+ circuit and telemetry entries

## Features

### 🏁 Circuit Analysis Page
- Browse 15 iconic F1 circuits
- Filter by circuit type (Street, Permanent, Hybrid)
- Search circuits by name or country
- **Pagination** (6 items per page)
- **Bootstrap Modal** displays detailed circuit info:
  - Track specifications
  - Engineering challenges
  - Record holders & lap times

### ⚙️ Telemetry & Aerodynamics Page
- Explore 15 F1 vehicle components
- Filter by technology category
- **Pagination** (6 items per page)
- **Bootstrap Modal** shows technical details:
  - Specifications grid
  - Performance impact
  - Engineering concerns

### 📊 Live Race Schedule (Home Page)
- Fetches upcoming races from Ergast F1 API
- Displays next 5 races
- Real-time data with error handling
- Loading states for better UX

### 🎨 Responsive Design
- Mobile-first approach
- Flexbox layout system
- Bootstrap 5 components
- Optimized for all screen sizes (375px - 1920px)

## Custom UI Requirement (Bootstrap Modal)

**Implementation Details:**

1. **Circuit Modal** (`#circuitModal`)
   - Triggered when clicking circuit cards
   - Shows full circuit specifications
   - Displays engineering challenges for suspension, aerodynamics, braking, tires

2. **Telemetry Modal** (`#telemetryModal`)
   - Triggered when clicking component cards
   - Renders technical specs grid
   - Shows performance impact and applications

## Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/elie802/FullStack_Project.git
cd FullStack_Project
```

2. Start local development:
```bash
python -m http.server 8000
```

3. Visit `http://localhost:8000`

## Deployment

### Deploy to Vercel

1. Push to GitHub:
```bash
git push origin main
```

2. Visit [vercel.com](https://vercel.com)
3. Import project from GitHub
4. Click Deploy
5. Get your live URL

## Code Quality

- ✅ ES6 Classes - Modern JavaScript architecture
- ✅ No jQuery - Pure vanilla JavaScript
- ✅ Semantic HTML5 - Proper element usage
- ✅ Responsive CSS - Mobile-first design
- ✅ Error Handling - Graceful API failure management
- ✅ Loading States - User feedback for async operations

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Project Files