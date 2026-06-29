-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text not null,
  phone_number text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. SPORTS
create table public.sports (
  id uuid default uuid_generate_v4() primary key,
  name text not null unique,
  icon_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. COURTS
create table public.courts (
  id uuid default uuid_generate_v4() primary key,
  sport_id uuid references public.sports(id) on delete restrict not null,
  name text not null,
  description text,
  location_text text not null,
  google_maps_url text,
  price_per_hour numeric not null,
  open_time time not null,
  close_time time not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. COURT IMAGES
create table public.court_images (
  id uuid default uuid_generate_v4() primary key,
  court_id uuid references public.courts(id) on delete cascade not null,
  image_url text not null,
  is_primary boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. FACILITIES
create table public.facilities (
  id uuid default uuid_generate_v4() primary key,
  name text not null unique,
  icon_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. COURT FACILITIES (Many-to-Many)
create table public.court_facilities (
  court_id uuid references public.courts(id) on delete cascade not null,
  facility_id uuid references public.facilities(id) on delete cascade not null,
  primary key (court_id, facility_id)
);

-- 7. BOOKINGS
create table public.bookings (
  id uuid default uuid_generate_v4() primary key,
  customer_id uuid references public.profiles(id) on delete restrict not null,
  court_id uuid references public.courts(id) on delete restrict not null,
  booking_date date not null,
  start_time time not null,
  duration_hours integer not null,
  total_price numeric not null,
  status text not null check (status in ('ACTIVE', 'COMPLETED', 'CANCELLED')) default 'ACTIVE',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. REVIEWS
create table public.reviews (
  id uuid default uuid_generate_v4() primary key,
  booking_id uuid references public.bookings(id) on delete restrict not null unique,
  court_id uuid references public.courts(id) on delete cascade not null,
  customer_id uuid references public.profiles(id) on delete cascade not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);


-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.sports enable row level security;
alter table public.courts enable row level security;
alter table public.court_images enable row level security;
alter table public.facilities enable row level security;
alter table public.court_facilities enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;

-- PROFILES: Customers can view and update their own profile
create policy "Users can view their own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update their own profile" on public.profiles for update using (auth.uid() = id);

-- SPORTS: Anyone can read (Customer apps only need read access)
create policy "Sports are viewable by everyone" on public.sports for select using (true);

-- COURTS: Anyone can read
create policy "Courts are viewable by everyone" on public.courts for select using (true);

-- COURT IMAGES: Anyone can read
create policy "Court images are viewable by everyone" on public.court_images for select using (true);

-- FACILITIES: Anyone can read
create policy "Facilities are viewable by everyone" on public.facilities for select using (true);
create policy "Court facilities are viewable by everyone" on public.court_facilities for select using (true);

-- BOOKINGS: Customers can insert, select, and update (to cancel) their own bookings
create policy "Users can view their own bookings" on public.bookings for select using (auth.uid() = customer_id);
create policy "Users can create their own bookings" on public.bookings for insert with check (auth.uid() = customer_id);
create policy "Users can update their own bookings" on public.bookings for update using (auth.uid() = customer_id);

-- REVIEWS: Anyone can read reviews, but only the customer of the booking can insert
create policy "Reviews are viewable by everyone" on public.reviews for select using (true);
create policy "Users can create review for their booking" on public.reviews for insert with check (auth.uid() = customer_id);
