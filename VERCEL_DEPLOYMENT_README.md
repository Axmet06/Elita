# Vercel Deployment Configuration

## Purpose of vercel.json

This file contains a rewrite rule that fixes 404 errors when accessing routes directly on Vercel (like /admin or /profile).

### The Problem

Single Page Applications (SPAs) like this React app handle routing on the client-side using JavaScript. However, when a user:

1. Visits a URL directly (e.g., https://your-site.vercel.app/admin)
2. Refreshes a page on a route other than the root

The Vercel server tries to find a file at that exact path and returns a 404 error since the file doesn't exist physically.

### The Solution

The rewrite rule in vercel.json tells Vercel to serve index.html for all routes:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This allows the React Router to handle the routing on the client-side, enabling proper navigation to all routes in the SPA.

### How It Works

1. User visits /admin
2. Vercel doesn't find a file at /admin
3. The rewrite rule redirects all requests to index.html
4. React Router loads and handles the /admin route client-side
5. The correct component is displayed to the user

This is a standard configuration for deploying SPAs on Vercel.