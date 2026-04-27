// Mock data for creator campaigns

export type SubmissionStatus = 'none' | 'pending' | 'approved' | 'rejected';

export interface ExampleVideo {
  id: string;
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
  duration: string;
  creator: string;
}

export interface Campaign {
  id: string;
  brand: string;
  brandLogo: string;
  brandColor: string;
  title: string;
  payoutPerVideo: number;
  deadline: string;
  deadlineDate: Date;
  brief: string;
  requirements: string[];
  exampleVideos: ExampleVideo[];
  submissionStatus: SubmissionStatus;
  submittedUrl?: string;
  submittedAt?: string;
  category: string;
  spots: number;
  spotsRemaining: number;
}

export const campaigns: Campaign[] = [
  {
    id: '1',
    brand: 'GlowSkin',
    brandLogo: '✨',
    brandColor: '#FF6B9D',
    title: 'Summer Glow Routine',
    payoutPerVideo: 250,
    deadline: 'May 15, 2026',
    deadlineDate: new Date('2026-05-15'),
    brief:
      'Show your morning skincare routine using GlowSkin Vitamin C Serum. Start with cleansing, apply the serum, and show the "glow" result. Keep it authentic — we want real reactions, not scripted reads. Film in natural lighting for best results.',
    requirements: [
      'Video must be 30-60 seconds',
      'Show the product clearly at least twice',
      'Tag @GlowSkinOfficial',
      'Use hashtag #GlowWithUs',
      'Must post on TikTok or Instagram Reels',
      'No competitor products visible',
    ],
    exampleVideos: [
      {
        id: 'v1',
        title: 'Morning Glow Tutorial',
        thumbnailUrl: 'https://picsum.photos/seed/glow1/400/600',
        videoUrl: 'https://www.tiktok.com/@example/video/1',
        duration: '0:45',
        creator: '@skincarebyjess',
      },
      {
        id: 'v2',
        title: 'Get Ready With Me',
        thumbnailUrl: 'https://picsum.photos/seed/glow2/400/600',
        videoUrl: 'https://www.tiktok.com/@example/video/2',
        duration: '0:38',
        creator: '@beautywithlaura',
      },
    ],
    submissionStatus: 'none',
    category: 'Beauty',
    spots: 50,
    spotsRemaining: 23,
  },
  {
    id: '2',
    brand: 'FitFuel',
    brandLogo: '💪',
    brandColor: '#4ECDC4',
    title: 'Pre-Workout Energy Boost',
    payoutPerVideo: 400,
    deadline: 'May 20, 2026',
    deadlineDate: new Date('2026-05-20'),
    brief:
      'Create an energetic video showing your pre-workout routine with FitFuel Energy Drink. Show yourself mixing/drinking it, then transition to your workout. Use trending audio and show genuine energy. The vibe is hype and authentic.',
    requirements: [
      'Video must be 15-45 seconds',
      'Show the can/bottle prominently',
      'Include a workout transition',
      'Tag @FitFuelEnergy',
      'Use hashtag #FueledByFitFuel',
      'Film in gym or home workout setting',
    ],
    exampleVideos: [
      {
        id: 'v3',
        title: 'Gym Motivation',
        thumbnailUrl: 'https://picsum.photos/seed/fit1/400/600',
        videoUrl: 'https://www.instagram.com/reel/example1',
        duration: '0:32',
        creator: '@fitjake',
      },
      {
        id: 'v4',
        title: 'Morning Workout Fuel',
        thumbnailUrl: 'https://picsum.photos/seed/fit2/400/600',
        videoUrl: 'https://www.instagram.com/reel/example2',
        duration: '0:28',
        creator: '@trainwithtara',
      },
    ],
    submissionStatus: 'pending',
    submittedUrl: 'https://www.tiktok.com/@mycreator/video/123456',
    submittedAt: 'Apr 25, 2026',
    category: 'Fitness',
    spots: 30,
    spotsRemaining: 8,
  },
  {
    id: '3',
    brand: 'BrewHaus',
    brandLogo: '☕',
    brandColor: '#D4A373',
    title: 'Cozy Coffee Moments',
    payoutPerVideo: 175,
    deadline: 'May 10, 2026',
    deadlineDate: new Date('2026-05-10'),
    brief:
      'Capture a cozy coffee moment using BrewHaus Cold Brew. Focus on the aesthetic — pour shots, latte art, peaceful mornings. ASMR-style sounds are a bonus. Show the product in a lifestyle setting that feels aspirational but attainable.',
    requirements: [
      'Video must be 20-50 seconds',
      'Aesthetic/lifestyle feel required',
      'Show the BrewHaus packaging clearly',
      'Tag @BrewHausCoffee',
      'Use hashtag #BrewHausMoments',
      'ASMR sound design preferred',
    ],
    exampleVideos: [
      {
        id: 'v5',
        title: 'Rainy Day Coffee ASMR',
        thumbnailUrl: 'https://picsum.photos/seed/brew1/400/600',
        videoUrl: 'https://www.tiktok.com/@example/video/3',
        duration: '0:42',
        creator: '@coffeevibes',
      },
    ],
    submissionStatus: 'approved',
    submittedUrl: 'https://www.tiktok.com/@mycreator/video/789',
    submittedAt: 'Apr 20, 2026',
    category: 'Lifestyle',
    spots: 100,
    spotsRemaining: 45,
  },
  {
    id: '4',
    brand: 'PawPals',
    brandLogo: '🐾',
    brandColor: '#FFB347',
    title: 'Happy Pets, Happy Life',
    payoutPerVideo: 300,
    deadline: 'Jun 1, 2026',
    deadlineDate: new Date('2026-06-01'),
    brief:
      'Show your pet enjoying PawPals organic treats. We want genuine happy reactions — tail wags, excited jumps, the works. Bonus if you can show the before (showing the treat) and after (happy pet) moment. Keep it fun and shareable.',
    requirements: [
      'Video must be 15-60 seconds',
      'Pet must be clearly visible and happy',
      'Show the PawPals treat bag',
      'Tag @PawPalsOfficial',
      'Use hashtag #PawPalsHappy',
      'No other pet food brands visible',
    ],
    exampleVideos: [
      {
        id: 'v6',
        title: 'My Dog Tries PawPals',
        thumbnailUrl: 'https://picsum.photos/seed/paw1/400/600',
        videoUrl: 'https://www.tiktok.com/@example/video/4',
        duration: '0:35',
        creator: '@dogsofinstagram',
      },
      {
        id: 'v7',
        title: 'Cat Treat Reaction',
        thumbnailUrl: 'https://picsum.photos/seed/paw2/400/600',
        videoUrl: 'https://www.instagram.com/reel/example3',
        duration: '0:22',
        creator: '@meowlife',
      },
    ],
    submissionStatus: 'none',
    category: 'Pets',
    spots: 75,
    spotsRemaining: 60,
  },
  {
    id: '5',
    brand: 'TechVibe',
    brandLogo: '🎮',
    brandColor: '#7B68EE',
    title: 'Unbox the Future',
    payoutPerVideo: 500,
    deadline: 'May 25, 2026',
    deadlineDate: new Date('2026-05-25'),
    brief:
      'Create an exciting unboxing video of the TechVibe Pro Headset. Build anticipation, show the packaging details, and end with your genuine first reaction to the sound quality. Gamers and music lovers are the target audience.',
    requirements: [
      'Video must be 45-90 seconds',
      'Unboxing must feel genuine',
      'Show the box, accessories, and product',
      'Tag @TechVibeGaming',
      'Use hashtag #TechVibeUnboxed',
      'Film reaction to first listen',
    ],
    exampleVideos: [
      {
        id: 'v8',
        title: 'Pro Headset Unboxing',
        thumbnailUrl: 'https://picsum.photos/seed/tech1/400/600',
        videoUrl: 'https://www.tiktok.com/@example/video/5',
        duration: '1:12',
        creator: '@techreviewbro',
      },
    ],
    submissionStatus: 'rejected',
    submittedUrl: 'https://www.tiktok.com/@mycreator/video/456',
    submittedAt: 'Apr 22, 2026',
    category: 'Tech',
    spots: 20,
    spotsRemaining: 5,
  },
  {
    id: '6',
    brand: 'ZenMind',
    brandLogo: '🧘',
    brandColor: '#98D8C8',
    title: 'Daily Mindfulness Challenge',
    payoutPerVideo: 200,
    deadline: 'Jun 10, 2026',
    deadlineDate: new Date('2026-06-10'),
    brief:
      'Share your mindfulness or meditation routine using the ZenMind app. Show how you start your day with a guided session, your peaceful setup, and how it impacts your mood. Authentic, calm vibes only.',
    requirements: [
      'Video must be 30-60 seconds',
      'Show the ZenMind app on screen',
      'Demonstrate a calm, peaceful routine',
      'Tag @ZenMindApp',
      'Use hashtag #ZenMindDaily',
      'Natural, soft lighting preferred',
    ],
    exampleVideos: [
      {
        id: 'v9',
        title: 'My Morning Meditation',
        thumbnailUrl: 'https://picsum.photos/seed/zen1/400/600',
        videoUrl: 'https://www.tiktok.com/@example/video/6',
        duration: '0:48',
        creator: '@mindfulana',
      },
      {
        id: 'v10',
        title: 'Peaceful Start to the Day',
        thumbnailUrl: 'https://picsum.photos/seed/zen2/400/600',
        videoUrl: 'https://www.instagram.com/reel/example4',
        duration: '0:55',
        creator: '@yogawithmark',
      },
    ],
    submissionStatus: 'none',
    category: 'Wellness',
    spots: 40,
    spotsRemaining: 31,
  },
];
