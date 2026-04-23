# ReliefAI — Disaster Management & SOS Rescue Platform

A full React Native (Expo) mobile app for coordinating disaster response between victims, volunteers, and NGO admins.

---

## Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (iOS or Android)

### Install & Run

```bash
cd ReliefAI
npm install
npx expo start
```

Scan the QR code with Expo Go to run on your device, or press `a` for Android emulator / `i` for iOS simulator.

---

## Demo Login

Use the quick demo buttons on the login screen, or enter these credentials (any password works):

| Role | Email |
|------|-------|
| Victim | ayesha@example.com |
| Volunteer | bilal@example.com |
| NGO Admin | sara@ngo.org |

---

## App Structure

```
src/
├── screens/
│   ├── auth/          # Splash, Onboarding, Login, Signup, RoleSelection
│   ├── victim/        # VictimHome (SOS), IncidentTracking
│   ├── volunteer/     # Dashboard, IncidentList, IncidentDetail
│   ├── admin/         # NGODashboard, IncidentList, IncidentDetail, TeamAssignment
│   └── shared/        # SafetyTips, EmergencyContacts, Profile, Notifications
├── components/        # Button, Card, InputField, StatusBadge, IncidentCard, etc.
├── navigation/        # Auth, Victim, Volunteer, Admin, Root navigators
├── data/              # mockData.js — all sample data
├── services/          # incidentService.js, authService.js (mock, ready for backend)
├── hooks/             # useAuth (context), useIncidents
├── utils/             # helpers.js
└── theme/             # colors, typography, spacing
```

---

## Features

### Victim
- Big SOS button with confirmation flow
- Disaster type selection + optional note
- GPS location capture (mock)
- Incident tracking timeline (Pending → Assigned → Approaching → Resolved)
- Safety tips, emergency contacts, notifications

### Volunteer
- Dashboard with active assignment stats
- Incident list with filter tabs
- Accept task, mark approaching, mark resolved
- One-tap call to victim, open location in Maps

### NGO Admin
- Live analytics dashboard (total, pending, assigned, resolved)
- Full incident list with search + filter
- Incident detail with victim info
- Team assignment screen with ETA selection

---

## Backend Integration

All data flows through `src/services/`. Replace mock implementations with real API calls:

```js
// incidentService.js — replace delay() + local array with:
const response = await fetch(`${API_BASE_URL}/incidents`, { ... });

// authService.js — replace with Firebase Auth or JWT:
const { user } = await signInWithEmailAndPassword(auth, email, password);
```

Notifications are structured for easy Firebase Cloud Messaging (FCM) integration — just replace `mockNotifications` with FCM token registration and push handling.

---

## Tech Stack

- React Native + Expo (SDK 51)
- React Navigation (Native Stack + Bottom Tabs)
- expo-location (location permissions)
- @expo/vector-icons (Ionicons)
- react-native-safe-area-context
- react-native-gesture-handler
