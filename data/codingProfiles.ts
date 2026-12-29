export type PlatformId =
  | 'codolio'
  | 'leetcode'
  | 'gfg'
  | 'codeforces'
  | 'linkedin';

export interface ProfileStat {
  label: string;
  value: string;
  detail?: string;
}

export interface CodingProfile {
  id: PlatformId;
  name: string;
  username?: string;
  tagline: string;
  url: string;
  screenshot: string;
  screenshotAlt: string;
  badge?: string;
  stats: ProfileStat[];
}

/**
 * Authoritative cross-platform aggregate problem count taken directly
 * from the Codolio profile screenshot (public/profile_images/codolio.png).
 * Never compute by summing individual platforms to avoid double-counting.
 */
export const CODOLIO_AGGREGATE = {
  questionsSolved: 2007,
  activeDays: 540,
  contestsAttended: 50,
  maxStreak: 145,
} as const;

export const CODING_PROFILES: CodingProfile[] = [
  {
    id: 'codolio',
    name: 'Codolio',
    username: '@Shubh_10',
    tagline: 'Aggregate cross-platform problem-solving tracker',
    url: 'https://codolio.com/profile/Shubh_10/problemSolving',
    screenshot: '/profile_images/codolio.png',
    screenshotAlt: 'Codolio profile screenshot for Shubhang Singh showing 2007 questions solved, 540 active days, and 50 contests attended',
    badge: 'Aggregate Total',
    stats: [
      { label: 'Questions Solved', value: '2,007', detail: 'Authoritative total' },
      { label: 'Active Days', value: '540', detail: 'Max streak: 145d' },
      { label: 'Contests Attended', value: '50', detail: 'CF 21 · LC 13 · CC 16' },
    ],
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    username: 'shubh65432',
    tagline: 'Algorithmic problem solving & weekly contests',
    url: 'https://leetcode.com/u/shubh65432/',
    screenshot: '/profile_images/leetcode.png',
    screenshotAlt: 'LeetCode profile screenshot for shubh65432 showing 563 problems solved and 1771 contest rating',
    badge: 'Top 9.83%',
    stats: [
      { label: 'Problems Solved', value: '563', detail: '165E · 309M · 89H' },
      { label: 'Contest Rating', value: '1,771', detail: 'Peak: 1,808' },
      { label: 'Badges', value: '9', detail: '365 Days Badge' },
    ],
  },
  {
    id: 'gfg',
    name: 'GeeksforGeeks',
    username: 'singhshubh7qz4',
    tagline: 'DSA practice, POTDs & campus leaderboard',
    url: 'https://www.geeksforgeeks.org/profile/singhshubh7qz4?tab=activity',
    screenshot: '/profile_images/gfg.png',
    screenshotAlt: 'GeeksforGeeks profile screenshot for Shubhang Singh showing 912 problems solved, 2863 coding score, and Institute Rank 2',
    badge: 'Institute Rank #2',
    stats: [
      { label: 'Problems Solved', value: '912', detail: '122B · 253E · 465M · 72H' },
      { label: 'Coding Score', value: '2,863', detail: '424 POTDs solved' },
      { label: 'Longest Streak', value: '135d', detail: 'Institute Rank #2' },
    ],
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    username: 'singhshubhang',
    tagline: 'Competitive programming & timed contests',
    url: 'https://codeforces.com/profile/singhshubhang',
    screenshot: '/profile_images/codeforces.png',
    screenshotAlt: 'Codeforces profile screenshot for singhshubhang showing rating 1373 and max Specialist rating 1424',
    badge: 'Max: Specialist',
    stats: [
      { label: 'Current Rating', value: '1,373', detail: 'Pupil' },
      { label: 'Max Rating', value: '1,424', detail: 'Specialist' },
      { label: 'Friends', value: '18', detail: 'Registered 2y ago' },
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    username: 'Shubhang Singh',
    tagline: 'Professional networking & academic profile',
    url: 'https://www.linkedin.com/in/shubhang-singh-28663b317/',
    screenshot: '/profile_images/linkedln.png',
    screenshotAlt: 'LinkedIn profile screenshot for Shubhang Singh, CSE student at IIIT Naya Raipur with 500+ connections',
    badge: 'Verified',
    stats: [
      { label: 'Role', value: 'CSE Student', detail: 'IIIT Naya Raipur' },
      { label: 'Connections', value: '500+', detail: 'Verified profile' },
      { label: 'Location', value: 'India', detail: 'Uttar Pradesh' },
    ],
  },
];
