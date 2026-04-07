# RateIt — Service Rating Platform

A full-stack rating & review platform for **Hotels**, **Restaurants**, and **Movies**.
Built with React.js frontend + Node.js Vercel Serverless API functions.

- **Movies**: Live data from TMDB API
- **Hotels & Restaurants**: Curated dummy data via serverless endpoints
- **Features**: Search, sort by rating/price/runtime, filter by category/cuisine/veg, pagination

## Tech Stack

- **Frontend**: React.js 18, React Router v6
- **Backend**: Vercel Serverless Functions (Node.js)
- **API**: TMDB (The Movie Database) for live movie data
- **Styling**: Custom CSS with design tokens (dark theme)
- **Deployment**: Vercel

---

## Local Development

### Prerequisites
- Node.js 18+
- npm
- TMDB API key (free from https://www.themoviedb.org/settings/api)

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/service-ratings.git
cd service-ratings

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env
# Edit .env and add your TMDB API key

# 4. Install Vercel CLI (for local serverless functions)
npm i -g vercel

# 5. Run locally with serverless functions
vercel dev
```

App runs at `http://localhost:3000`

---

## Deployment on Vercel (Step-by-Step)

### Step 1: Get a TMDB API Key
1. Go to https://www.themoviedb.org/signup
2. Create a free account
3. Go to Settings → API → Create → Developer
4. Copy your **API Key (v3 auth)**

### Step 2: Push to GitHub
```bash
# Initialize git
git init
git add .
git commit -m "Initial commit: RateIt service rating platform"

# Create repo on GitHub (go to github.com/new)
git remote add origin https://github.com/YOUR_USERNAME/service-ratings.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy on Vercel
```bash
# Option A: Via CLI
npm i -g vercel
vercel login
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name: service-ratings
# - Directory: ./
# - Override settings? No
```

**Option B: Via Vercel Dashboard (Recommended)**
1. Go to https://vercel.com/dashboard
2. Click **"Add New" → "Project"**
3. Import your GitHub repo
4. Framework Preset: **Create React App**
5. Click **Deploy**

### Step 4: Add Environment Variables
1. Go to your project on Vercel Dashboard
2. Click **Settings → Environment Variables**
3. Add:
   - Key: `TMDB_API_KEY`
   - Value: `your_tmdb_api_key_here`
   - Environment: Production, Preview, Development
4. Click **Save**

### Step 5: Redeploy
```bash
# After adding env vars, redeploy
vercel --prod
```
Or go to Deployments tab → click "..." on latest → **Redeploy**

---

## Project Structure

```
service-ratings/
├── api/                    # Vercel Serverless Functions
│   ├── movies.js           # TMDB live API proxy
│   ├── hotels.js           # Dummy hotel data + sorting/filtering
│   └── restaurants.js      # Dummy restaurant data + sorting/filtering
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js       # Fixed nav with mobile hamburger
│   │   ├── Footer.js
│   │   ├── SearchBar.js
│   │   ├── SortDropdown.js
│   │   ├── ServiceCard.js  # Reusable card with image, rating, price
│   │   ├── StarRating.js   # SVG star rating display
│   │   └── PageHeader.js
│   ├── pages/
│   │   ├── Home.js         # Hero + category cards
│   │   ├── Hotels.js       # Hotel listing with filters
│   │   ├── Restaurants.js  # Restaurant listing with cuisine/veg filter
│   │   └── Movies.js       # Movie listing with TMDB + pagination
│   ├── styles/
│   │   └── global.css      # Design tokens, animations
│   ├── App.js
│   └── index.js
├── vercel.json             # Vercel routing config
├── .env.example
├── .gitignore
└── package.json
```

## API Endpoints

| Endpoint | Params | Source |
|----------|--------|--------|
| `/api/movies` | `query`, `sort`, `page` | TMDB API (live) |
| `/api/hotels` | `query`, `sort`, `category` | Dummy data |
| `/api/restaurants` | `query`, `sort`, `cuisine`, `veg` | Dummy data |

### Sort values
- `rating_desc` / `rating_asc` — by average rating
- `price_desc` / `price_asc` — by price (hotels/restaurants)
- `runtime_desc` / `runtime_asc` — by runtime (movies)
- `reviews` — by most reviewed
- `newest` — by release date (movies)

---

## Built by Vishal | LaunchifyX
