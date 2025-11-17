import type { Metadata } from '@/app/(form)/types';

export default {
  path: '/review-checkout',
  stepLabel: 'Review selection and checkout',
  backButtonLabel: 'Back',
  nextButtonLabel: 'Reserve Now',
} as const satisfies Metadata;
