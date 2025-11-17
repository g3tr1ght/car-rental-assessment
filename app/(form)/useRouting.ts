'use client';

import { usePathname, useRouter } from 'next/navigation';

import { steps } from '@/app/(form)/steps';
import { useEvent } from '@/libs/utils/useEvent';

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export const useRouting = () => {
  const router = useRouter();
  const path = usePathname();
  const currentStepIndex = steps.findIndex((step) => step.path === path);

  const next = useEvent(() => {
    if (currentStepIndex >= steps.length - 1) return;

    const nextStep = steps[currentStepIndex + 1];
    router.push(nextStep.path);
  });

  const back = useEvent(() => {
    if (currentStepIndex === 0) return;

    const prevStep = steps[currentStepIndex - 1];
    router.push(prevStep.path);
  });

  return {
    currentStepIndex,
    next,
    back,
  };
};
