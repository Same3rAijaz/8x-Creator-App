# Written Reflection — 8x Creator App

## What Was Hard

### Navigation + Type Safety
React Navigation v7 with TypeScript required careful type definitions for the stack navigator params. Ensuring type-safe navigation between screens (especially passing `campaignId` to detail and submit screens) took some thought to get the generic types right.

### Dark Theme Design
Crafting a premium dark color palette that doesn't feel flat required layering multiple background levels (`background`, `backgroundSecondary`, `backgroundTertiary`, `card`, `cardElevated`). Getting the right contrast between text hierarchy levels needed iteration.

### URL Validation UX
Balancing between strict URL validation (regex for TikTok/Instagram URLs) and a good user experience required thinking about edge cases — should we validate on every keystroke or only on submit? Settled on real-time validation with visual feedback (green checkmark for valid, warning for invalid).

## What Was Easy

### Mock Data Design
Creating realistic campaign data was straightforward — just needed diverse brands across categories with varied payouts, deadlines, and submission statuses to showcase all states of the app.

### Component Architecture
The component breakdown was natural: `CampaignCard` and `StatusBadge` as reusable pieces, with clear screen boundaries for each feature (list → detail → submit → tracking).

### React Context
For mock data without a backend, React Context + useState is the simplest effective pattern. No need for Redux, Zustand, or other libraries — the state shape is flat and the mutations are simple.

## My Process

1. Read the assignment brief carefully, identified the 4 core features
2. Set up the React Native CLI project (no Expo, per preference)
3. Defined the data model first (types + mock campaigns)
4. Built the design system (colors, spacing, typography tokens)
5. Created reusable components bottom-up (StatusBadge → CampaignCard)
6. Built screens top-down following user flow (Browse → Detail → Submit → Track)
7. Wired up navigation (bottom tabs + native stack)
8. Validated TypeScript compilation

## How Long It Took

~2 hours total:
- 15 min: Project setup + dependencies
- 30 min: Data modeling + design system
- 45 min: Screen implementations (5 screens)
- 15 min: Navigation + wiring
- 15 min: Documentation, AI logs, reflection
