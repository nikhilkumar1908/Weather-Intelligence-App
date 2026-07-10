# Weather Intelligence App 🌤️

A modern, fast, and responsive weather intelligence dashboard built with React, Vite, Tailwind CSS, and Lucide Icons. It retrieves real-time geographical coordinates and high-precision meteorological forecasts entirely client-side using the Open-Meteo API, without requiring any server-side key storage or backends.

---

## 🚀 Live Preview & Deployment
- Fully optimized for static hosting platforms like **Cloudflare Pages**, **GitHub Pages**, **Vercel**, or **Netlify**.
- Requires **zero environment variables** or server secrets. All components resolve dynamically.

---

## ✨ Features
- **High Precision Geocoding Lookup**: Uses Open-Meteo Geocoding to locate any valid city worldwide along with its national flag or country name, state/region, and precise lat-long coordinates.
- **7-Day Dynamic Forecast**: Includes maximum and minimum temperatures, customizable meteorological condition icons, and WMO weather codes representation.
- **Smart Planning Recommendations**: Generates tailored lifestyle alerts, outdoor sport recommendations, UV/cold precautions, and wind warning indicators derived from the real-time forecast.
- **Responsive Fluid Design**: Fully optimized for ultra-wide desktop grids, medium tablet layouts, and touch-target friendly mobile screens.
- **Premium UX Micro-animations**: Uses `motion/react` for fluid, hardware-accelerated card entries, interactive hover responses, and staggered forecast card displays.
- **Robust Failure Resilience**: Complete with real-time request timeout controls, empty search protections, internet network offline catchers, and friendly retry workflows.
- **Skeleton Pulse Loading State**: Zero layout shift during API resolution using high-fidelity skeleton placeholders.

---

## 🛠️ Technologies Used
- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling Engine**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Typography Pairing**: Inter (sans-serif) & Space Grotesk (display headings) & JetBrains Mono (data/coordinates)
- **Vector Iconography**: [Lucide React](https://lucide.dev/)
- **Interaction Engine**: [Motion (by Framer)](https://motion.dev/)
- **Data Fetching API**: Public [Open-Meteo Geocoding and Forecast API](https://open-meteo.com/)

---

## 📂 Project Structure
```
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── CitySearch.tsx           # Search input bar with quick popular city tags
│   │   ├── CurrentWeatherCard.tsx   # Detailed display of temperature, coordinates, and wind
│   │   ├── ForecastSection.tsx      # Staggered 7-day weather prediction grid
│   │   ├── RecommendationsCard.tsx  # Dynamic weather-conditioned smart insights
│   │   ├── WeatherIcon.tsx          # Lucide SVG weather icon mapper
│   │   └── WeatherSkeleton.tsx      # Skeleton loader with layout-preservation blocks
│   ├── services/
│   │   └── weatherService.ts        # Open-Meteo fetch clients, timeout controls, and recommendation builders
│   ├── types.ts                     # Strict TypeScript interfaces for API contracts
│   ├── App.tsx                      # Core dashboard container, router/state manager
│   ├── index.css                    # Tailwind CSS v4 directives and Google Font loading
│   └── main.tsx                     # Entry point mounting point
├── index.html                       # HTML template wrapper
├── tsconfig.json                    # TypeScript compiler configuration
├── vite.config.ts                   # Vite compiler bundling alias and dev configurations
├── metadata.json                    # Application metadata specifications
└── README.md                        # Documentation and deployment instructions
```

---

## 📡 Open-Meteo API Specification
All requests are initiated over secure HTTPS and require **no API authentication keys**:
1. **Geocoding Search**: 
   - Endpoint: `https://geocoding-api.open-meteo.com/v1/search?name={cityName}&count=5`
2. **Forecast Weather**: 
   - Endpoint: `https://api.open-meteo.com/v1/forecast?latitude={latitude}&longitude={longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`

---

## 💻 Local Setup & Development

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher is recommended).

### Installation Steps
1. Clone or download the repository to your local computer.
2. Open your terminal in the project root directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Boot the development hot-reloading server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to: [http://localhost:3000](http://localhost:3000)

### Production Build
To compile and bundle the static application into production-ready output, run:
```bash
npm run build
```
This will compile assets and output highly-optimized HTML, CSS, and JS files into the `/dist` directory.

---

## ☁️ Cloudflare Pages Deployment

### Option A: Deployment via Direct GitHub Integration (Recommended)
1. Export or commit the codebase to your **GitHub** repository.
2. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
3. Navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
4. Select your `weather-intelligence-app` repository.
5. In the **Build settings**, specify the following parameters:
   - **Framework preset**: `Vite` (or None)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
6. Click **Save and Deploy**. Cloudflare will automatically build and distribute your static weather dashboard across its global edge network on every git push.

### Option B: Deployment via Wrangler CLI (Manual Upload)
If you prefer deploying directly from your local console:
1. Install Wrangler globally:
   ```bash
   npm install -g wrangler
   ```
2. Log in to your Cloudflare account:
   ```bash
   wrangler login
   ```
3. Deploy the compiled static `dist` folder:
   ```bash
   wrangler pages deploy dist --project-name=weather-intelligence-app
   ```

---

## 🔮 Future Enhancements
- **Metric Toggle**: Support toggling temperatures between Celsius and Fahrenheit (°F), and wind speed between km/h and mph.
- **Client-side Search History Persistence**: Store previous successful searches in `localStorage` for rapid lookup history chips.
- **Geolocation API auto-detect**: Request user permission to retrieve the device location coordinates directly on mount to load local weather automatically.
- **Additional Meteorology metrics**: Display humidity indexes, precipitation probability, pressure, and sunrise/sunset timelines.
