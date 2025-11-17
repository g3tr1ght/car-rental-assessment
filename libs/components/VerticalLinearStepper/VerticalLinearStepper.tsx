import { memo } from 'react';

import { Box, Button, Step, StepContent, StepLabel, Stepper } from '@mui/material';

export type VerticalLinearStepperProps = React.PropsWithChildren<{
  activeStepIndex: number;
  steps: Array<{
    stepLabel: string;
    backButtonLabel?: string;
    nextButtonLabel?: string;
    nextButtonType?: 'button' | 'submit' | 'reset';
  }>;
  onNext?: () => void;
  onBack?: () => void;
}>;

const VerticalLinearStepper: React.FC<VerticalLinearStepperProps> = (props) => {
  const { activeStepIndex, children, steps, onNext, onBack } = props;

  return (
    <Box sx={{ width: 400 }}>
      <Stepper activeStep={activeStepIndex} orientation='vertical'>
        {steps.map((step, index) => {
          const isCurrentStep = index === activeStepIndex;

          return (
            <Step key={index}>
              <StepLabel>{step.stepLabel}</StepLabel>
              {isCurrentStep && (
                <StepContent>
                  {children}
                  <Box sx={{ pt: 2 }}>
                    {step.backButtonLabel && (
                      <Button onClick={onBack} sx={{ mr: 1 }}>
                        {step.backButtonLabel}
                      </Button>
                    )}
                    {step.nextButtonLabel && (
                      <Button variant='contained' type={step.nextButtonType} onClick={onNext}>
                        {step.nextButtonLabel}
                      </Button>
                    )}
                  </Box>
                </StepContent>
              )}
            </Step>
          );
        })}
      </Stepper>
    </Box>
  );
};

export default memo(VerticalLinearStepper);
