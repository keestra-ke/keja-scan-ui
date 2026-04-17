# Refactor VacantKenya React App based on static HTML

The goal is to migrate the simple, clean design and functionality from the provided `index.html` into the React project structure, ensuring the app feels exactly like the prototype but with React's benefits.

## 1. UI/UX Style Migration
- Background: `#020617` (Slate 950)
- Primary Color: `#22c55e` (Emerald 500)
- Typography: Inter font
- Components: Minimalist cards with subtle borders and glassmorphism

## 2. Component Structure
- **App.tsx**: Main state holder (active tab, selected listing for bottom sheet)
- **Navbar.tsx**: Fixed header with "Vacant Kenya" title
- **Home/Feed.tsx**: Search input and listing cards
- **Map.tsx**: Leaflet integration with custom price pin markers
- **Services.tsx**: Simple service category cards
- **Alerts.tsx**: Neighborhood alert cards
- **BottomNav.tsx**: Tab switching navigation
- **BottomSheet.tsx**: Details view triggered by card clicks

## 3. Data Management
- Use the `listings` array provided in the HTML snippet
- Store `activeTab` and `selectedListing` in `App.tsx` state

## 4. Technical Implementation
- Leaflet: Use `L.map`, `L.tileLayer` (CartoDB Dark), and `L.divIcon` for price pins
- Tailwind: Convert inline CSS to utility classes
- State: `useState` for tabs and bottom sheet visibility
- Effects: `useEffect` for map initialization

## 5. File Updates
- `src/App.tsx`: Refactor to manage high-level state and layout
- `src/components/layout/Navbar.tsx`: Match the fixed header style
- `src/components/layout/BottomNav.tsx`: Implement the tab switching logic
- `src/pages/Home.tsx`: Implement the Feed section
- `src/pages/Browse.tsx`: Implement the Map section (renamed from Browse to Map)
- `src/pages/Services.tsx`: Simple service list
- `src/pages/Alerts.tsx`: Simple alerts list
- `src/components/listing/ListingCard.tsx`: Match the card style from HTML
- `src/components/listing/BottomSheet.tsx`: New component for the details sheet
