# 8x Creator App — Take-Home Assignment

A React Native CLI mobile app for creators to browse brand campaigns, read briefs, watch example videos, and submit their content for review.

## 📱 Features

### 1. Campaign Feed
- Browse active campaigns with brand, payout, deadline, and spots remaining
- Visual progress bar showing how many spots are filled
- Countdown days until deadline
- Category labels (Beauty, Fitness, Lifestyle, etc.)

### 2. Campaign Detail
- Full campaign brief with requirements checklist
- Horizontal scrollable example videos with thumbnails
- Play button overlay on video cards
- Deadline banner with urgency indicator
- Sticky submit button at bottom

### 3. Video Submission
- Platform selection (TikTok / Instagram)
- URL input with real-time validation (regex-based)
- Pre-submit checklist
- Simulated submission with loading state
- Success confirmation with navigation back

### 4. Submission Tracking
- Earnings dashboard with total approved earnings
- Status breakdown (Pending / Approved / Rejected counts)
- Per-submission cards with URL and date
- Resubmit option for rejected submissions

### 5. Profile
- Creator profile with stats
- Connected platforms
- Settings menu

## 🏗️ Tech Stack

- **React Native CLI** 0.85.2 (no Expo)
- **TypeScript** for type safety
- **React Navigation** (native stack + bottom tabs)
- **React Context** for state management
- **StyleSheet** API with design tokens

## 📂 Project Structure

```
src/
├── components/
│   ├── CampaignCard.tsx      # Campaign list card with stats
│   └── StatusBadge.tsx       # Color-coded status indicator
├── data/
│   └── campaigns.ts          # Mock campaign data + types
├── navigation/
│   ├── AppNavigator.tsx      # Navigation container + stack/tabs
│   └── types.ts              # Type-safe navigation params
├── screens/
│   ├── CampaignsScreen.tsx   # Main campaign feed
│   ├── CampaignDetailScreen.tsx  # Brief, examples, requirements
│   ├── SubmitVideoScreen.tsx # URL submission flow
│   ├── MySubmissionsScreen.tsx   # Submission tracking
│   └── ProfileScreen.tsx     # User profile + settings
├── store/
│   └── CampaignContext.tsx   # React Context for state
└── theme/
    └── colors.ts             # Design tokens (colors, spacing, etc.)
```

## 🎨 Design Decisions

1. **Dark theme** — Premium feel suited for creator-facing apps, reduces eye strain during extended use
2. **Brand-colored accents** — Each campaign uses the brand's color for visual distinction (progress bars, submit buttons, hero card borders)
3. **Emoji-based icons** — Avoided react-native-vector-icons complexity; emojis render natively and are more expressive for this prototype
4. **React Context over Redux** — Simple state management is sufficient for mock data; avoids over-engineering
5. **URL validation** — Regex-based validation for TikTok and Instagram URLs gives immediate user feedback
6. **Spots remaining + progress bar** — Creates urgency and gamification for creators

## 🚀 Running the App

### Prerequisites
- Node.js >= 22
- Java 21 (OpenJDK)
- Android SDK with an emulator or connected device

### Install & Run
```bash
cd CreatorApp
npm install
npx react-native run-android
```

## 🔄 What I'd Do Differently with More Time

1. **Video player** — Inline video playback using `react-native-video` instead of opening external links
2. **Animated transitions** — `react-native-reanimated` for shared element transitions between campaign card → detail
3. **Pull-to-refresh** — Add refresh capability on campaign list and submissions
4. **Filters & search** — Filter by category, payout range, deadline proximity
5. **Push notifications** — Notify creators when submissions are reviewed
6. **Backend integration** — REST API or GraphQL with real campaign data
7. **Testing** — Unit tests for business logic, integration tests for navigation flows
8. **Offline support** — Cache campaigns locally with AsyncStorage
