# Sporium Mobile App

**Version:** 1.0.0 (MVP)  
**Platform:** iOS + Android (React Native)  
**Backend:** Supabase  
**Status:** Foundation + Authentication Complete (M1-M2) ✅

---

## 📱 About Sporium

Sporium is a mobile application connecting amateur athletes to create matches, find sports partners, and build community through skill-based matching. The platform features:

- Sport-specific player matchmaking
- Location-based match discovery
- Skill-based ranking (ELO algorithm)
- Reliability scoring system
- Real-time messaging
- Push notifications

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Emulator

### Installation

```bash
# Clone the repository
cd sporium-app

# Install dependencies
npm install

# Start development server
npm start

# Run on specific platform
npm run ios       # iOS simulator
npm run android   # Android emulator
npm run web       # Web browser (testing only)
```

---

## 📂 Project Structure

```
sporium-app/
├── src/
│   ├── screens/          # Screen components
│   │   ├── auth/         # ✅ Login, Register
│   │   ├── onboarding/   # ✅ 3-step onboarding
│   │   ├── main/         # 🚧 Home (placeholder)
│   │   ├── match/        # 🔜 M3, M4 (TODO)
│   │   └── messaging/    # 🔜 M5 (TODO)
│   ├── navigation/       # ✅ React Navigation setup
│   ├── services/         # ✅ Supabase client
│   ├── components/       # Reusable UI components
│   ├── utils/            # Helper functions
│   ├── hooks/            # Custom React hooks
│   └── constants/        # App constants
├── __tests__/            # Test files
├── assets/               # Images, fonts
├── App.js                # ✅ Root component
└── package.json          # Dependencies

✅ = Implemented
🚧 = Partial / Placeholder
🔜 = TODO (see __TODO_ files)
```

---

## 🎯 Implementation Status

### ✅ M1: Foundation Setup (Complete)
- [x] Expo project initialization
- [x] React Navigation setup
- [x] Supabase client configuration
- [x] Project folder structure
- [x] ESLint + Prettier

### ✅ M2: Authentication & Onboarding (Complete / AC1)
- [x] Login screen with email/password
- [x] Registration with validation + KVKK consent
- [x] 3-step onboarding flow:
  - Step 1: Sport selection (Futbol, Basketbol, Tenis, Voleybol)
  - Step 2: Position selection
  - Step 3: Skill level (Bronze, Silver, Gold, Platinum)

### 🔜 M3-M12: Remaining Milestones (TODO)
See `src/**/__TODO_*.js` files for detailed implementation plans:
- `__TODO_M3_MatchDiscovery.js` - Location-based match discovery (AC2)
- `__TODO_M4_MatchCreation.js` - Match creation & applications
- `__TODO_M5_Messaging.js` - Real-time chat (AC3)
- `__TODO_M6_RatingSystem.js` - ELO rating system (AC4)
- `__TODO_M7_ReliabilityScore.js` - Ghosting penalties (AC5)
- `__TODO_M8_PushNotifications.js` - FCM notifications (AC6)
- `__TODO_M9_RatingEnforcement.js` - Soft-mandatory rating
- `__TODO_M10_Observability.js` - Sentry + analytics
- `__TODO_M11_Testing.js` - E2E tests
- `__TODO_M12_Deployment.md` - Production deployment guide

---

## ⚙️ Configuration

### Supabase Setup (Required)

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Update `src/services/supabase.js` with your credentials:

```javascript
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';
```

3. Create database tables (see `Analyses/2026-02-07-sporium-platform/F2-F3-01-solution-proposal.md` for schema)

### Environment Variables

Create `.env` file (not tracked in git):
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
MAPBOX_ACCESS_TOKEN=your-mapbox-token  # (for M3)
```

---

## 🧪 Testing

```bash
# Run unit tests (when configured)
npm test

# Run linting
npm run lint

# Run formatting
npm run format
```

---

## 📦 Build & Deploy

### Development Build
```bash
npm start
```

### Production Build (Expo EAS)
```bash
# iOS
eas build --platform ios

# Android
eas build --platform android
```

### Submit to Stores
```bash
# iOS App Store
eas submit --platform ios

# Google Play
eas submit --platform android
```

See `__TODO_M12_Deployment.md` for detailed deployment checklist.

---

## 📚 Documentation

- **Planning Docs:** `Analyses/2026-02-07-sporium-platform/`
  - F0: Request Summary
  - F1: Intent, Rules & Constraints
  - F2-F3: Ideal Solution Design (FROZEN baseline)
  - F6: Delivery Plan (12 milestones, 100 tasks)
  - F7: Project Structure & Execution Log

- **Architecture:** See F2-F3 solution proposal for detailed architecture

---

## 🛠️ Tech Stack

- **Frontend:** React Native 0.81.5 + Expo ~54.0
- **Backend:** Supabase (PostgreSQL + PostGIS + Auth + Realtime)
- **Maps:** Mapbox SDK (M3+)
- **Notifications:** Firebase Cloud Messaging (M8)
- **Error Tracking:** Sentry (M10)
- **Analytics:** PostHog or Supabase Logs (M10)

---

## 🔒 Security & Compliance

- **Authentication:** Supabase Auth (OAuth 2.0 + JWT)
- **Authorization:** Row Level Security (RLS) policies
- **Data Privacy:** KVKK/GDPR compliant (consent forms, minimal data collection)
- **No sensitive data:** No phone numbers or TC numbers in MVP

---

## 📝 License

Private - Furkan Özkan (Product Owner)

---

## 📞 Contact

**Product Owner:** Furkan Özkan  
**Session:** `Analyses/2026-02-07-sporium-platform/`

---

## 🚧 Next Steps

1. **Complete Supabase setup** (create tables, enable PostGIS)
2. **Implement M3:** Location-based match discovery with Mapbox
3. **Implement M4:** Match creation and application system
4. **Continue with M5-M12** as per delivery plan

For detailed task list, see `Analyses/2026-02-07-sporium-platform/F6-01-delivery-plan.md`.
