# Microgrid Demo Project

This repo contains three parts:
- `mobile-app/` — Expo React Native mobile app (Dashboard + Node detail).
- `functions/` — Firebase Cloud Functions to auto-create alerts for nearby surplus nodes.
- `seeder/` — Node.js Firestore seeder script to populate demo data.

## Quick start

### 1) Mobile app
- Install Expo CLI: `npm install -g expo-cli`
- CD into `mobile-app` and run `npm install`
- Replace `mobile-app/firebaseConfig.js` with your Firebase project's config.
- Run `npm start` or `expo start`

### 2) Cloud Functions
- Deploy functions via Firebase CLI:
  - `cd functions`
  - `npm install`
  - `firebase deploy --only functions` (requires firebase-tools and project setup)
- The function `notifyNearbySurplus` will trigger when a hospital node becomes low.

### 3) Seeder (populate Firestore)
- Set up a Firebase service account key:
  - In Firebase Console → Project Settings → Service accounts → Generate new private key.
  - Save JSON file locally and set:
    `export GOOGLE_APPLICATION_CREDENTIALS="/path/to/key.json"`
- Run:
  - `cd seeder`
  - `npm install`
  - `npm run seed`

## Notes & Next steps
- This is a demo scaffold. For production:
  - Add security rules.
  - Implement authentication (Firebase Auth).
  - Configure FCM for push notifications.
  - Improve geospatial lookup (use Firestore with geohashes or a dedicated service).
  - For payments integrate Razorpay or Stripe on backend.

If you want, I can:
- Add animated icons and polish the visual theme more.
- Generate a zip with these files for direct download.
- Provide deployment commands step-by-step for Firebase & Expo.
