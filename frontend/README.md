# Smart Flatmate Frontend

A responsive React and Vite frontend for the Smart Flatmate shared-living platform.

## Run locally

```bash
npm install
npm run dev
```

## Configuration

Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to the existing backend API URL.

The supplied workspace contained no existing backend files or API implementation. Discovery, expenses, tasks, messages and notifications therefore use clearly separated local demo state. Replace that state with real service calls before production use.
