'use client';

import { useMemo } from 'react';

import { Stack } from '@mui/material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { renderDigitalClockTimeView } from '@mui/x-date-pickers/timeViewRenderers';
import dayjs from 'dayjs';
import { useSelector } from 'react-redux';

import { useAppDispatch } from '@/app/store';
import { selectEndDateTime, selectStartDateTime, updateError } from '@/libs/services/reservation';
import { useEvent } from '@/libs/utils/useEvent';

const viewRenderers = { hours: renderDigitalClockTimeView, minutes: renderDigitalClockTimeView };

const StartEndDateTimeForm: React.FC = () => {
  const startDateTime = useSelector(selectStartDateTime);
  const startDateTimeValue = useMemo(() => dayjs(startDateTime.value), [startDateTime.value]);
  const startDateTimeError = useMemo(
    () =>
      startDateTime.error
        ? {
            textField: {
              error: true,
              helperText: startDateTime.error,
            },
          }
        : {},
    [startDateTime.error],
  );

  const endDateTime = useSelector(selectEndDateTime);
  const endDateTimeValue = useMemo(() => dayjs(endDateTime.value), [endDateTime.value]);
  const endDateTimeError = useMemo(
    () =>
      endDateTime.error
        ? {
            textField: {
              error: true,
              helperText: endDateTime.error,
            },
          }
        : {},
    [endDateTime.error],
  );

  const dispatch = useAppDispatch();
  const resetErrors = useEvent(() => {
    dispatch(updateError(['startDateTime', null]));
    dispatch(updateError(['endDateTime', null]));
  });

  return (
    <Stack spacing={2} sx={{ pt: 2 }}>
      <DateTimePicker
        defaultValue={startDateTimeValue}
        label='Start date/time'
        disablePast
        name='startDateTime'
        onChange={resetErrors}
        slotProps={startDateTimeError}
        viewRenderers={viewRenderers}
      />
      <DateTimePicker
        defaultValue={endDateTimeValue}
        label='End date/time'
        disablePast
        name='endDateTime'
        onChange={resetErrors}
        slotProps={endDateTimeError}
        viewRenderers={viewRenderers}
      />
    </Stack>
  );
};

export default StartEndDateTimeForm;
