# NOVAFLOW frontend redesign

This update refreshes the React frontend visual system while preserving the existing FastAPI backend, route structure, authentication flow, Axios API client, and endpoint integrations.

## Visual direction
- Dark indigo workspace sidebar with responsive mobile navigation
- Clean light analytics workspace with violet accents
- KPI cards, order activity chart, recent order list, and AI Studio callout
- Updated typography, spacing, borders, hover states, and responsive breakpoints
- Existing Users, Orders, Analytics, Settings, Login, Register, and AI Studio pages remain included

## Run locally
1. Extract this ZIP.
2. Open a terminal in `admin-dashboard/frontend`.
3. Run `npm install`.
4. Copy `.env.example` to `.env` if needed and set `VITE_API_URL=http://127.0.0.1:8000`.
5. Run `npm run dev`.
6. Keep the FastAPI backend running in another terminal.

## Compatibility note
`@vitejs/plugin-react` is pinned to the Vite 6-compatible 4.x line to avoid the peer-dependency mismatch caused by resolving the `latest` plugin release against Vite 6.

## Preserved API integrations
The frontend continues to use the existing API client and routes, including dashboard stats/recent orders, users, orders, authentication, and all AI Studio endpoints. No backend files or database schema were changed by this visual redesign.

The weekly order activity chart is still the original illustrative frontend series; it is not represented as a live historical time series.
