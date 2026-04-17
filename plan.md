# Project Vision: VacantKenya (Keja Scan)

A tenant-first platform for discovering, booking, and managing rental properties in Kenya, with a strong emphasis on safety, trust, and a comprehensive ecosystem of related services.

## Core Features & System Logic

### 2.1. User System
*   **Authentication:** Phone number and OTP (One-Time Password) login.
*   **Role Management:** Users select their role upon signup: Tenant or Caretaker.
*   **Caretaker Verification:**
    *   Mandatory verification process for caretakers.
    *   Requires National ID upload/capture.
    *   Requires full name verification.
    *   On-site GPS verification during property posting.
*   **Profile Details:** Users can manage their profile information, including name, phone, role, and optionally a profile photo.

### 2.2. Home Page (`/`)
*   **Hero Section:** Engaging search bar and a compelling tagline.
*   **Interactive Map:** Full-width Nairobi map displaying real-time rental pins. Pins should be clickable to show a preview.
*   **Featured Listings:** Grid of featured listing cards. Each card should display:
    *   Primary photo.
    *   Rent amount (Ksh).
    *   Area/Neighborhood.
    *   "Verified" badge if applicable.
*   **Call to Actions:**
    *   Prominent "I'm Looking for a House" button (links to Browse/Search).
    *   "Post Vacant House" button (links to Caretaker posting flow).
*   **Tenant Safety Banner:** A dismissible banner with crucial tenant safety tips.

### 2.3. Browse/Search Page (`/browse`)
*   **Layout:** Split view: interactive map on one side, filter/sort options and listing card grid on the other.
*   **Filters:**
    *   Neighborhood (Dropdown/Searchable).
    *   Price Range (Slider).
    *   Room Size: Length (meters), Width (meters).
    *   Number of Rooms (Dropdown/Stepper).
    *   Floor Type (Checkboxes: Concrete, Wood, Tiles, Other).
    *   Safety Rating (Slider 1-10).
    *   Crime Trend (Checkboxes: Improving, Stable, Worsening).
*   **Sorting Options:** Rent (Low-High, High-Low), Safety Rating (High-Low), Newest Listings.
*   **Listing Cards (in grid):** Similar to home page cards but with more detail:
    *   Primary photo.
    *   Rent amount (Ksh).
    *   Location (Neighborhood).
    *   Dimensions (Length x Width meters).
    *   "Verified" badge.
    *   Safety Rating (e.g., 4.5/5 stars).

### 2.4. Listing Detail Page (`/listings/:id`)
*   **Photo Carousel:** High-resolution image gallery of the property.
*   **Interactive Map:** Embedded map showing the exact location with directions.
*   **Full Property Details:**
    *   Rent amount (Ksh).
    *   Dimensions (Length x Width meters).
    *   Shape (Square/Rectangle).
    *   Floor Type.
    *   Building Materials.
    *   Detailed Description.
*   **Neighborhood Safety Section:**
    *   Safety Rating (overall).
    *   Crime Trend.
    *   Common Crimes in the area.
*   **Tenant Safety Tips:** Specific tips relevant to the property's location/type.
*   **Tenant Insurance Information:** Basic guidance on rental insurance.
*   **Caretaker Contact:** Contact details (phone/messaging) become available *after* the tenant expresses interest.
*   **Call to Action:** "Express Interest" button.
*   **Previous Tenant Reviews:** Section displaying aggregated reviews for the property/caretaker.

### 2.5. Caretaker Side: Post Vacant House Flow
*   **Initiation:** Accessed via "Post Vacant House" button.
*   **GPS Verification:** Mandatory on-site GPS capture to verify the caretaker's location is at the property. Strict radius (e.g., ~100m).
*   **Photo Upload:** Minimum of 3 photos required.
*   **Mandatory Details:** Input fields for all property details (rent, dimensions, shape, floor type, materials, description).
*   **Caretaker Details:** Confirmation of caretaker's verified details.
*   **Status:** Property initially saved with "Pending" status.
*   **Verification:** Admin or automated system reviews and verifies the property based on provided details and GPS data, changing status to "Verified".
*   **Dashboard:** Simple dashboard for caretakers to view:
    *   Vacant properties.
    *   Booked properties.
    *   Occupied properties.

### 2.6. Booking & Interest Flow
*   **Tenant:** Clicks "Express Interest" on a listing.
*   **Notification:** Caretaker receives a notification (in-app/push) about the new interest.
*   **Communication:** Enabled chat/messaging between tenant and caretaker.
*   **Deposit Tracking (Placeholder):**
    *   Initial manual tracking.
    *   Future integration with M-Pesa STK Push for secure payments.
*   **Tenant Reviews:** Prompt for tenants to leave a review after move-in confirmation.

### 2.7. Safety & Trust Features
*   **"Verified" Badge:** Awarded to listings with successful on-site GPS verification by the caretaker.
*   **Safety Ratings:** Calculated based on user feedback and crime data.
*   **Crime Trends:** Information on local crime patterns.
*   **Safety Tips:** Educational content for tenants.
*   **Insurance Education:** Resources on rental insurance importance.

### 2.8. Services Integration
*   **Categories:** Movers, Gas Delivery, Locksmiths, Painters, Electricians, Plumbers, Wi-Fi Providers, Water Service Providers, General Fundis.
*   **Provider Registration:** Service providers register via the app, providing details and service types.
*   **Listing:** Providers are listed and searchable within the app.

### 2.9. Neighborhood Alerts
*   **Target Audience:** Registered and verified tenants.
*   **Content:** Alerts for water outages, security issues, power cuts, community announcements.
*   **Targeting:** Alerts sent based on the tenant's registered neighborhood.

### 2.10. Interface/UX
*   **Fluid & Liquid Feel:** Smooth transitions and animations.
*   **Welcome Message:** Personalized greeting upon login.
*   **Promoted Listings:** Featured listings prioritized in views.
*   **Trending Listings:** Dynamic display of popular properties.
*   **Map View:** Real-time pins updating as user pans/zooms.
*   **GPS Verified Listings:** Clear visual indicator for properties verified via on-site GPS.
*   **M-Pesa Integration:** Placeholder for payment and verification flows.

### 2.11. Monetization (Placeholder)
*   Explore a credit system for enhanced listing visibility and premium service provider features.

## Supabase Database Schema Definition

### `User` Table (Extending default Supabase Auth `auth.users`)
*   `id` (UUID, Primary Key, Foreign Key to `auth.users.id`)
*   `role` (TEXT, CHECK (role IN ('Tenant', 'Caretaker')), NOT NULL)
*   `phone` (TEXT, UNIQUE, NOT NULL)
*   `national_id` (TEXT, NULLABLE)
*   `full_name` (TEXT, NOT NULL)
*   `profile_photo_url` (TEXT, NULLABLE)
*   `created_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())
*   `updated_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())

### `Listing` Table
*   `id` (UUID, Primary Key, DEFAULT gen_random_uuid())
*   `title` (TEXT, NOT NULL)
*   `description` (TEXT, NOT NULL)
*   `location` (GEOGRAPHY(Point, 4326), NOT NULL) -- Stores latitude/longitude as a point
*   `latitude` (NUMERIC, NOT NULL)
*   `longitude` (NUMERIC, NOT NULL)
*   `photos` (TEXT[], NOT NULL) -- Array of URLs
*   `rent_per_month_ksh` (NUMERIC, NOT NULL)
*   `length_meters` (NUMERIC(5, 2), NULLABLE) -- e.g., 10.50
*   `width_meters` (NUMERIC(5, 2), NULLABLE) -- e.g., 8.25
*   `shape` (TEXT, CHECK (shape IN ('Square', 'Rectangle')), NULLABLE)
*   `number_of_rooms` (SMALLINT, NULLABLE)
*   `floor_type` (TEXT, CHECK (floor_type IN ('Concrete', 'Wood', 'Tiles', 'Other')), NULLABLE)
*   `materials` (TEXT, NULLABLE)
*   `status` (TEXT, DEFAULT 'Pending', CHECK (status IN ('Pending', 'Verified', 'Booked', 'Occupied')), NOT NULL)
*   `caretaker_id` (UUID, REFERENCES `User`(id), NOT NULL)
*   `safety_rating` (SMALLINT, CHECK (safety_rating >= 1 AND safety_rating <= 10), NULLABLE)
*   `crime_trend` (TEXT, CHECK (crime_trend IN ('Improving', 'Stable', 'Worsening')), NULLABLE)
*   `common_crimes` (TEXT, NULLABLE)
*   `verified_on_site` (BOOLEAN, DEFAULT FALSE)
*   `created_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())
*   `updated_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())

### `BookingInterest` Table
*   `id` (UUID, Primary Key, DEFAULT gen_random_uuid())
*   `tenant_id` (UUID, REFERENCES `User`(id), NOT NULL)
*   `listing_id` (UUID, REFERENCES `Listing`(id), NOT NULL)
*   `status` (TEXT, DEFAULT 'Expressed Interest', CHECK (status IN ('Expressed Interest', 'Confirmed', 'Occupied', 'Cancelled')), NOT NULL)
*   `interest_date` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW()) -- When interest was expressed
*   `confirmation_date` (TIMESTAMP WITH TIME ZONE, NULLABLE) -- When caretaker confirmed
*   `move_in_date` (TIMESTAMP WITH TIME ZONE, NULLABLE) -- When tenant moved in
*   `created_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())
*   `updated_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())

### `Review` Table
*   `id` (UUID, Primary Key, DEFAULT gen_random_uuid())
*   `listing_id` (UUID, REFERENCES `Listing`(id), NOT NULL)
*   `tenant_id` (UUID, REFERENCES `User`(id), NOT NULL) -- Tenant who left the review
*   `rating` (SMALLINT, CHECK (rating >= 1 AND rating <= 5), NOT NULL)
*   `comment` (TEXT, NOT NULL)
*   `review_date` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())
*   `created_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())
*   `updated_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())

### `ServiceProvider` Table
*   `id` (UUID, Primary Key, DEFAULT gen_random_uuid())
*   `name` (TEXT, NOT NULL)
*   `service_type` (TEXT, CHECK (service_type IN ('Mover', 'Water Vendor', 'Locksmith', 'Fundi', 'Electrician', 'Plumber', 'Wi-Fi Provider', 'Painter', 'Other')), NOT NULL)
*   `estate` (TEXT, NULLABLE) -- Neighborhood where they primarily operate
*   `contact_phone` (TEXT, NOT NULL)
*   `description` (TEXT, NULLABLE)
*   `is_verified` (BOOLEAN, DEFAULT FALSE) -- For service providers
*   `created_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())
*   `updated_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())

### `CommunityAlert` Table
*   `id` (UUID, Primary Key, DEFAULT gen_random_uuid())
*   `estate` (TEXT, NOT NULL) -- Neighborhood the alert applies to
*   `title` (TEXT, NOT NULL)
*   `description` (TEXT, NOT NULL)
*   `type` (TEXT, CHECK (type IN ('Security', 'Water', 'Power', 'Community Announcement', 'Other')), NOT NULL)
*   `posted_by_id` (UUID, REFERENCES `User`(id), NULLABLE) -- Could be admin or a verified user role
*   `alert_date` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())
*   `created_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())
*   `updated_at` (TIMESTAMP WITH TIME ZONE, DEFAULT NOW())

## UI/UX Considerations
*   **Theme:** Maintain the dark-emerald Kenyan-inspired theme.
*   **Responsiveness:** Mobile-first approach, ensuring a seamless experience across devices.
*   **Animations:** Fluid transitions for screens, modals, and interactive elements.
*   **User Flow:** Intuitive navigation and clear calls to action.

## Monetization Strategy (Placeholder)
*   Explore a credit system for enhanced listing visibility and premium service provider features.