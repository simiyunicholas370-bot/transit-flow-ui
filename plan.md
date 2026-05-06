# SwiftTransit - Public Bus Transport App Plan

A comprehensive, responsive, and accessible public bus transport application with real-time tracking, route planning, and notifications.

## 1. Core Features
- **Real-time Tracking**: Interactive map (simulated) showing bus locations and movement.
- **Route Planning**: Search interface for finding the best routes between locations.
- **Schedule Display**: Detailed timetables for all bus lines.
- **User Notifications**: Alerts for delays, service updates, and trip reminders.
- **Accessibility**: High contrast, large touch targets, and clear typography.

## 2. Technical Stack
- **Framework**: React 19 + Vite + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Components**: Shadcn/UI (Button, Input, Card, Tabs, Sheet, etc.)
- **Notifications**: Sonner

## 3. Design System (Minimalist Style)
- **Primary Color**: #2563EB (Swift Blue)
- **Accent Color**: #EA580C (Alert Orange)
- **Background**: #F8FAFC (Slate 50)
- **Typography**: Inter (Sans-serif)

## 4. Components Structure
- `src/components/layout/Navbar.tsx`: Responsive navigation with mobile drawer.
- `src/components/bus/BusMap.tsx`: Simulated real-time map with moving markers.
- `src/components/bus/RoutePlanner.tsx`: Search form for route planning.
- `src/components/bus/BusSchedule.tsx`: List/Table of bus timings.
- `src/components/bus/NotificationCenter.tsx`: Overlay for recent alerts.
- `src/components/bus/BusCard.tsx`: Summary card for a specific bus route.

## 5. Development Steps
1.  **Setup**: Define theme in `index.css` and configure Tailwind.
2.  **Layout**: Create the main responsive wrapper and navigation.
3.  **Real-time Tracking**: Build the map component with simulation logic.
4.  **Planning & Schedules**: Implement search and listing functionality.
5.  **Notifications**: Integrate sonner and build the notification UI.
6.  **Refinement**: Ensure mobile responsiveness and accessibility standards.
