# StayEasy — Expo React Native Hotel Booking App

This repository contains a sample hotel booking mobile app built with Expo and React Native (JavaScript). It demonstrates authentication with Firebase, Firestore data storage, a booking flow, reviews, a Deals tab (FakeStore API), and weather lookup for hotel locations (OpenWeather). The project is intentionally small and opinionated so you can extend it.

The README explains how to set up the app locally, where to put local API keys (kept out of git), how the main features work, and troubleshooting tips.

---

## Quick links
- Project root: `hotel-booking-app/`
- Main entry: `App.js`
- Auth provider: `src/context/AuthContext.js`
- Firebase init: `src/services/firebase.js`
- OpenWeather key (local): `src/services/openweather.local.js` (ignored)
- Firebase local config: `src/services/firebaseConfig.local.js` (ignored)

## Features
- Email/password authentication (Firebase Auth)
- Firestore-backed user profiles and bookings (`users/{uid}/bookings`)
- Explore hotels, Hotel details, Reviews
- Booking flow with date pickers and price summary
- Deals tab using FakeStore API showing product cards
- Weather lookup per hotel using OpenWeather geocoding + weather APIs
- Themed UI (see `src/theme.js`), shared LoadingOverlay component

## Prerequisites
- Node.js (14+ recommended)
- Expo CLI (optional globally) or use `npx expo` commands
- A Firebase project with Firestore and Email/Password auth enabled
- An OpenWeatherMap API key (for weather features)

## Setup (Windows / PowerShell)

1. Clone the repo and open the project folder:

```powershell
git clone <repo-url>
cd 219088399_ZS_Mazibuko_Final\hotel-booking-app
```

2. Install dependencies:

```powershell
npm install
# or: yarn
```

3. Create local config files (these are ignored by git). In `src/services/` create the following files.

- `firebaseConfig.local.js` (replace with values from Firebase Console -> Project settings -> SDK):

```javascript
// src/services/firebaseConfig.local.js
module.exports = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};
```

- `openweather.local.js` (your OpenWeather API key):

```javascript
// src/services/openweather.local.js
module.exports = { OPENWEATHER_KEY: 'your_openweather_key_here' };
```

These files are intentionally local-only so you don't accidentally commit secrets. The app tries to require them at runtime; if missing, weather features will be disabled with a warning.

4. Ensure assets exist
- `assets/icon.png` — app icon/logo used in Splash and auth screens
- `assets/hotel1.png`, `assets/hotel2.png`, `assets/hotel3.png` — sample hotel images (the app references these). If you remove or rename assets, update references or use remote URIs in code.

5. Start the app

```powershell
npx expo start -c
# Use the Expo Go app or an emulator to preview
```

The `-c` flag clears Metro's cache — useful after adding local assets or changing native modules.

## Firebase notes
- Make sure Firestore rules allow the operations you need during development, or use the Firebase Emulator Suite for local testing.
- The app creates a `users/{uid}` document on signup (see `src/context/AuthContext.js`). Booking documents are written to `users/{uid}/bookings`.

Example minimal Firestore rules for development (not for production):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow write: if request.auth.uid == userId;
      allow read: if request.auth.uid == userId;
      match /bookings/{bookingId} {
        allow read, write: if request.auth.uid == userId;
      }
    }
    match /hotels/{hotelId}/reviews/{reviewId} {
      allow create: if request.auth != null;
      allow read: if true;
    }
    // allow read access to hotels collection for the app
    match /hotels/{hotelId} { allow read: if true; }
  }
}
```

Adjust rules for production, add validation, and consider using Cloud Functions for server-side enforcement.

## Weather (OpenWeather)
- The app calls the OpenWeather Geocoding API first (to get lat/lon) and then the weather-by-coordinates endpoint. This works better for ambiguous or partial location names.
- If weather is `null` or shows "Weather unavailable", check the terminal logs — the app logs 4xx/5xx responses to help debug (e.g., 401 means invalid API key).

## Running & testing flows
- Sign up: Create an account using an email and password (minimum 6 chars). On successful sign-up, a `users/{uid}` Firestore document is created.
- Explore & details: Browse hotels and open a hotel's Details screen to see weather and reviews.
- Booking: From Hotel Details, press "Book Now" to choose dates and rooms. Confirming writes to Firestore in `users/{uid}/bookings`.
- My Bookings: Shows real-time list of bookings (uses Firestore listeners).
- Deals: Pulls sample products from FakeStore and displays them in a responsive card grid.

## Troubleshooting
- Metro errors about missing images: ensure referenced image files exist in `assets/` (e.g., `icon.png`, `hotel1.png`). If you add/remove assets, restart Metro and clear cache: `npx expo start -c`.
- OpenWeather returning 401/403: verify `src/services/openweather.local.js` key is correct and active.
- Duplicate module.exports errors in local config files: ensure each local file exports a single object. Example:

```javascript
module.exports = { OPENWEATHER_KEY: 'abc' };
```

- Firestore permission errors: check rules in Firebase console and authenticate as the correct user.

## Project structure (important files)
- `App.js` — app bootstrap and providers
- `src/navigation/` — navigation stacks and tabs
- `src/context/AuthContext.js` — auth provider, signIn/signUp/signOut
- `src/screens/` — screens folder (Auth, Explore, Deals, Booking, Profile, etc.)
- `src/components/LoadingOverlay.js` — reusable loader
- `src/services/firebase.js` — Firebase initialization
- `src/services/api.js` — FakeStore and OpenWeather helpers
- `src/services/openweather.local.js` — local OpenWeather key (ignored)
- `src/services/firebaseConfig.local.js` — local Firebase config (ignored)
- `src/theme.js` — central colors and spacing

## Extending the app
- Map OpenWeather icon codes to local images: implement a mapping and show specific weather icons per condition.
- Add a `DealDetails` screen and navigate from Deals cards.
- Add push notifications for booking reminders (requires Firebase Cloud Messaging setup / Expo Notification services).
- Add more robust pricing rules, promo codes, and cancellation flows.

## Security & production
- Never commit `openweather.local.js` or `firebaseConfig.local.js` into source control.
- For production, store secrets in secure server-side environments and avoid shipping API keys in mobile apps when possible. Use a backend or cloud functions to mediate sensitive calls.

## Support
If you want me to implement any of the extensions above (e.g., local weather icons, DealDetails screen, Lottie animations for success flows), tell me which one and I'll scaffold it.

---

Made with care — this README should be a complete starting point. If you want the README to include CLI commands for building a standalone binary (EAS / expo build), or CI setup, tell me and I will add those sections.
