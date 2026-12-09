export const ITEM_CATEGORIES = [
  { value: 'electronics', label: 'Electronics & Gadgets' },
  { value: 'wallet_bag', label: 'Wallets, Bags & Backpacks' },
  { value: 'keys', label: 'Keys & Access Cards' },
  { value: 'documents_id', label: 'IDs & Documents' },
  { value: 'accessories', label: 'Watches, Glasses & Jewelry' },
  { value: 'clothing', label: 'Clothing & Footwear' },
  { value: 'books_stationery', label: 'Books & Stationery' },
  { value: 'other', label: 'Other Belongings' },
];

export const CATEGORY_LABELS = Object.fromEntries(
  ITEM_CATEGORIES.map((cat) => [cat.value, cat.label])
);

export const STATUS_META = {
  open: { label: 'Open', tone: 'blue' },
  under_review: { label: 'Under Review', tone: 'amber' },
  matched: { label: 'Matched', tone: 'indigo' },
  verification_pending: { label: 'Verification Pending', tone: 'purple' },
  recovered: { label: 'Recovered', tone: 'emerald' },
  closed: { label: 'Closed', tone: 'slate' },
  flagged: { label: 'Flagged', tone: 'red' },
  pending: { label: 'Pending', tone: 'amber' },
  notified: { label: 'Notified', tone: 'blue' },
  verification_in_progress: { label: 'Verifying', tone: 'purple' },
  verified: { label: 'Verified', tone: 'emerald' },
  rejected: { label: 'Rejected', tone: 'red' },
  disputed: { label: 'Disputed', tone: 'red' },
  needs_admin_review: { label: 'Admin Review', tone: 'amber' },
  scheduled: { label: 'Scheduled', tone: 'blue' },
  ready_for_pickup: { label: 'Ready for Pickup', tone: 'indigo' },
  in_transit: { label: 'In Transit', tone: 'purple' },
  handed_over: { label: 'Handed Over', tone: 'amber' },
  confirmed_received: { label: 'Confirmed Received', tone: 'emerald' },
  cancelled: { label: 'Cancelled', tone: 'slate' },
  completed: { label: 'Completed', tone: 'emerald' },
  started: { label: 'Started', tone: 'blue' },
  failed: { label: 'Failed', tone: 'red' },
  skipped: { label: 'Skipped', tone: 'slate' },
  escalated: { label: 'Escalated', tone: 'amber' },
};

export const AI_AGENTS = [
  {
    id: 'ImageIntelligenceAgent',
    name: 'Image Intelligence Agent',
    role: 'Visual Feature & Metadata Extraction',
    description:
      'Analyses uploaded photographs via Gemini Vision to extract brand, colors, visible text, condition, and distinctive markings.',
  },
  {
    id: 'SmartMatchingAgent',
    name: 'Smart Matching Agent',
    role: 'Multi-Signal Similarity Scoring',
    description:
      'Compares visual signatures, descriptions, categories, coordinates, and timestamps to produce ranked match candidates.',
  },
  {
    id: 'OwnershipVerificationAgent',
    name: 'Ownership Verification Agent',
    role: 'Confidential Challenge & Evaluation',
    description:
      'Generates non-sensitive ownership questions from private verification details and evaluates claimant answers.',
  },
  {
    id: 'NotificationAgent',
    name: 'Notification Agent',
    role: 'In-App & Email Alert Dispatch',
    description:
      'Alerts owners and finders when high-confidence matches, verification steps, or recovery updates occur.',
  },
  {
    id: 'RecoveryCoordinationAgent',
    name: 'Recovery Coordination Agent',
    role: 'Handover Scheduling & Confirmation',
    description:
      'Coordinates safe pickup locations, tracks handover states, and records dual owner/finder confirmations.',
  },
  {
    id: 'AdminMonitoringAgent',
    name: 'Admin Monitoring Agent',
    role: 'Integrity, Duplicates & Escalations',
    description:
      'Flags suspicious reports, duplicate submissions, and uncertain verification outcomes for human review.',
  },
];

export const DEFAULT_MAP_CENTER = [20.5937, 78.9629];
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
