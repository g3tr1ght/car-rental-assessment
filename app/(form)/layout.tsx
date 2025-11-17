'use client';

import { ViewTransition } from 'react';

import { steps } from '@/app/(form)/steps';
import { useRouting } from '@/app/(form)/useRouting';
import { useAppDispatch } from '@/app/store';
import type { WizardFormProps } from '@/libs/components/WizardForm';
import { WizardForm } from '@/libs/components/WizardForm';
import { useCreateReservation, validateFields } from '@/libs/services/reservation';
import { useEvent } from '@/libs/utils/useEvent';

const FormLayout: React.FC<React.PropsWithChildren> = (props) => {
  const { children } = props;
  const dispatch = useAppDispatch();
  const routing = useRouting();
  const { createReservation } = useCreateReservation();
  const handleSubmit: WizardFormProps['onSubmit'] = useEvent(async (fields) => {
    const isLastStep = routing.currentStepIndex === steps.length - 1;
    const isValid = dispatch(validateFields(fields));
    if (!isValid) return false;
    if (isLastStep) {
      const createReservationResult = await createReservation();

      return !createReservationResult.error;
    }

    return true;
  });

  return (
    <ViewTransition>
      <WizardForm
        activeStepIndex={routing.currentStepIndex}
        steps={steps}
        onNext={routing.next}
        onBack={routing.back}
        onSubmit={handleSubmit}
      >
        {children}
      </WizardForm>
    </ViewTransition>
  );
};

export default FormLayout;
