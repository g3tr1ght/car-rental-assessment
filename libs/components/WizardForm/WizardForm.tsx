import { memo, useMemo } from 'react';

import type { VerticalLinearStepperProps } from '@/libs/components/VerticalLinearStepper';
import { VerticalLinearStepper } from '@/libs/components/VerticalLinearStepper';
import { useEvent } from '@/libs/utils/useEvent';

type Fields = { [key: string]: string };

export type WizardFormProps = VerticalLinearStepperProps & {
  onSubmit: (fields: Fields) => boolean | Promise<boolean>;
};

const WizardForm: React.FC<WizardFormProps> = (props) => {
  const { onNext, onSubmit, steps: _steps, ...rest } = props;
  const steps = useMemo(
    () => _steps.map((step) => ({ ...step, nextButtonType: 'submit' as const })),
    [_steps],
  );
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = useEvent(async (event) => {
    event.preventDefault();
    // FormDataEntryValue is of type string | File, we can assume that our values are only strings
    const fields = Object.fromEntries(new FormData(event.currentTarget)) as Fields;
    const result = await onSubmit(fields);
    if (result && onNext) {
      onNext();
    }
  });

  return (
    <form onSubmit={handleSubmit}>
      <VerticalLinearStepper {...rest} steps={steps} />
    </form>
  );
};

export default memo(WizardForm);
