# Smart Urban Rental Assistance Platform

A minimal rental platform for students and bachelors: verified listings, transparent info, and secure communication.

## Tech stack

- **Frontend:** React (Vite) + React Router
- **Backend:** Node.js + Express
- **Database:** SQLite (single file, no server)

## Modules (current)

| Module | Status |
|--------|--------|
| 21. AI-Based Rental Recommendation | Basic: area match + rent sort |
| 22. Authentication & Authorization | Login, signup, JWT, tenant/owner roles |
| 23. Smart Location & Proximity | Preferred area (e.g. near college) used in recommendations |
| 24. Intelligent Search & Ranking | Recommendations sorted by area + rent |
| 25. Tenant–Owner Trust Score | Placeholder (default score 5.0) |
| 26. Automated Rental Agreement | Placeholder |
| 27. Digital Rent Payment | Placeholder |

## How to run

### Backend

```bash
cd backend
npm install
npm start
```

Runs at **http://localhost:5000**

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs at **http://localhost:3000** and proxies `/api` to the backend.

### First use

1. **Seed demo data** (optional but recommended):
   ```bash
   cd backend
   npm run seed
   ```
   This adds 12 demo listings in Nagpur and demo user accounts.

2. Open http://localhost:3000
3. **Login with demo accounts** or **Sign up** as Tenant (student/bachelor) or Owner (landlord)
4. **Demo Credentials:**
   - **Tenants:**
     - `student1@demo.com` / `student123`
     - `student2@demo.com` / `student123`
   - **Owners:**
     - `owner1@demo.com` / `owner123`
     - `owner2@demo.com` / `owner123`
5. **Features:**
   - Browse listings with filters (area, rent range, property type, gender)
   - View owner contact info (email, phone)
   - **For You** (recommendations): personalized listings based on preferred area
   - Owners can add/edit listings with property type (Flat/Room/PG/Hostel) and gender preference (Boys/Girls/Any)
   - Payment page is demo-only (no actual processing)

## API overview

- `POST /api/auth/signup` – Sign up (tenant/owner) - owners can add phone number
- `POST /api/auth/login` – Login
- `GET /api/listings` – List all listings (public) with filters: `?area=X&city=Y&min_rent=Z&max_rent=W&property_type=T&gender_preference=G`
- `GET /api/listings/:id` – Get one listing (public) - includes owner contact info
- `POST /api/listings` – Create listing (owner, auth) - includes property_type, gender_preference, image_url
- `GET /api/recommendations` – Recommended listings (auth; area + rent) with same filters as listings
- `GET /api/trust/:userId` – Trust score (placeholder)
- `POST /api/agreement/generate` – Agreement (placeholder)
- `POST /api/payment/pay` – Payment (placeholder - demo only)

## Project structure

```
backend/          # Express API
  db.js           # SQLite + schema
  seed.js         # Demo data seeder
  server.js       # App entry
  middleware/     # JWT auth
  routes/         # auth, listings, recommendation, trust, agreement, payment

frontend/         # React (Vite)
  src/
    api.js        # API client
    AuthContext.jsx
    App.jsx, Nav.jsx
    pages/        # Login, Signup, Listings, ListingDetail, CreateListing, Recommendations, Placeholders
```

Keep backend running while using the frontend.
