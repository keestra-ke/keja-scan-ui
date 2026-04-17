-- Enable PostGIS for location data
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create custom types (enums)
DO $$ BEGIN
    CREATE TYPE public.user_role AS ENUM ('Tenant', 'Caretaker');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE public.listing_status AS ENUM ('Pending', 'Verified', 'Booked', 'Occupied');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE public.shape_type AS ENUM ('Square', 'Rectangle');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE public.floor_type AS ENUM ('Concrete', 'Wood', 'Tiles', 'Other');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE public.crime_trend AS ENUM ('Improving', 'Stable', 'Worsening');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE public.service_type AS ENUM ('Mover', 'Water Vendor', 'Locksmith', 'Fundi', 'Electrician', 'Plumber', 'Wi-Fi Provider', 'Painter', 'Other');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE public.alert_type AS ENUM ('Security', 'Water', 'Power', 'Community Announcement', 'Other');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    role public.user_role NOT NULL DEFAULT 'Tenant',
    phone TEXT UNIQUE NOT NULL,
    national_id TEXT,
    full_name TEXT NOT NULL,
    profile_photo_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Listings table
CREATE TABLE IF NOT EXISTS public.listings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    location GEOGRAPHY(Point, 4326) NOT NULL,
    latitude NUMERIC NOT NULL,
    longitude NUMERIC NOT NULL,
    photos TEXT[] NOT NULL,
    rent_per_month_ksh NUMERIC NOT NULL,
    length_meters NUMERIC(10, 2),
    width_meters NUMERIC(10, 2),
    shape public.shape_type,
    number_of_rooms SMALLINT,
    floor_type public.floor_type,
    materials TEXT,
    status public.listing_status NOT NULL DEFAULT 'Pending',
    caretaker_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    safety_rating SMALLINT CHECK (safety_rating >= 1 AND safety_rating <= 10),
    crime_trend public.crime_trend,
    common_crimes TEXT,
    verified_on_site BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_listings_caretaker ON public.listings(caretaker_id);
CREATE INDEX IF NOT EXISTS idx_listings_status ON public.listings(status);
CREATE INDEX IF NOT EXISTS idx_listings_location ON public.listings USING GIST (location);

-- BookingInterest table
CREATE TABLE IF NOT EXISTS public.booking_interests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'Expressed Interest' CHECK (status IN ('Expressed Interest', 'Confirmed', 'Occupied', 'Cancelled')),
    interest_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    confirmation_date TIMESTAMP WITH TIME ZONE,
    move_in_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_booking_tenant ON public.booking_interests(tenant_id);
CREATE INDEX IF NOT EXISTS idx_booking_listing ON public.booking_interests(listing_id);

-- Review table
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
    tenant_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    rating SMALLINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    review_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reviews_listing ON public.reviews(listing_id);

-- ServiceProvider table
CREATE TABLE IF NOT EXISTS public.service_providers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    service_type public.service_type NOT NULL,
    estate TEXT,
    contact_phone TEXT NOT NULL,
    description TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- CommunityAlert table
CREATE TABLE IF NOT EXISTS public.community_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    estate TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    type public.alert_type NOT NULL,
    posted_by_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    alert_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_interests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_alerts ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Profiles
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Listings
CREATE POLICY "Listings are viewable by everyone" ON public.listings FOR SELECT USING (true);
CREATE POLICY "Caretakers can insert their own listings" ON public.listings FOR INSERT WITH CHECK (auth.uid() = caretaker_id);
CREATE POLICY "Caretakers can update their own listings" ON public.listings FOR UPDATE USING (auth.uid() = caretaker_id);

-- Booking Interests
CREATE POLICY "Tenants can view their own interests" ON public.booking_interests FOR SELECT USING (auth.uid() = tenant_id);
CREATE POLICY "Caretakers can view interests for their listings" ON public.booking_interests FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.listings WHERE public.listings.id = public.booking_interests.listing_id AND public.listings.caretaker_id = auth.uid())
);
CREATE POLICY "Tenants can express interest" ON public.booking_interests FOR INSERT WITH CHECK (auth.uid() = tenant_id);

-- Reviews
CREATE POLICY "Reviews are viewable by everyone" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Tenants can post reviews" ON public.reviews FOR INSERT WITH CHECK (auth.uid() = tenant_id);

-- Service Providers
CREATE POLICY "Service providers are viewable by everyone" ON public.service_providers FOR SELECT USING (true);

-- Community Alerts
CREATE POLICY "Community alerts are viewable by everyone" ON public.community_alerts FOR SELECT USING (true);