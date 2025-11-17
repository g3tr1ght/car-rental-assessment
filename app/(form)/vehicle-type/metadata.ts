import type { Metadata } from '@/app/(form)/types';

export default {
  path: '/vehicle-type',
  stepLabel: 'Select vehicle type',
  backButtonLabel: 'Back',
  nextButtonLabel: 'Continue',
} as const satisfies Metadata;
