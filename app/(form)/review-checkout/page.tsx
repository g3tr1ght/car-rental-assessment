/* eslint-disable @next/next/no-img-element */
'use client';

import { useRouter } from 'next/navigation';

import {
  Backdrop,
  Box,
  CircularProgress,
  Divider,
  FormLabel,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import dayjs from 'dayjs';
import { useSelector } from 'react-redux';

import { useAppDispatch } from '@/app/store';
import { theme } from '@/app/theme';
import {
  selectEmail,
  selectEndDateTime,
  selectStartDateTime,
  updateError,
  useCreateReservation,
  useSelectedVehicleType,
} from '@/libs/services/reservation';
import { formatError } from '@/libs/utils/error';
import { useEvent } from '@/libs/utils/useEvent';

const ReviewAndCheckoutForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const startDateTime = useSelector(selectStartDateTime);
  const startDate = dayjs(startDateTime.value).format('dddd, MMM DD, YYYY');
  const startTime = dayjs(startDateTime.value).format('hh:mm A');

  const endDateTime = useSelector(selectEndDateTime);
  const endDate = dayjs(endDateTime.value).format('dddd, MMM DD, YYYY');
  const endTime = dayjs(endDateTime.value).format('hh:mm A');

  const selectedVehicleType = useSelectedVehicleType();

  const email = useSelector(selectEmail);

  const resetErrors = useEvent(() => {
    dispatch(updateError(['email', null]));
  });

  const {
    result: { data, error, isLoading },
  } = useCreateReservation();

  if (!isLoading && !error && data) {
    router.push('/success');
  }

  return (
    <Stack spacing={3} sx={{ pt: 2 }}>
      <Paper>
        <Typography variant='h5' sx={{ margin: 2 }}>
          Reservation Details
        </Typography>
        <Divider sx={{ mt: 2, mb: 2 }} />
        <Box sx={{ margin: 2 }}>
          <Typography fontWeight='bold'>PICK-UP</Typography>
          <Typography>Boston Logan International Airport</Typography>
          <Typography>{startDate}</Typography>
          <Typography>{startTime}</Typography>
        </Box>
        <Divider sx={{ mt: 2, mb: 2 }} />
        <Box sx={{ margin: 2 }}>
          <Typography fontWeight='bold'>DROP-OFF</Typography>
          <Typography>Boston Logan International Airport</Typography>
          <Typography>{endDate}</Typography>
          <Typography>{endTime}</Typography>
        </Box>
      </Paper>
      <Paper>
        <Typography variant='h5' sx={{ margin: 2 }}>
          Vehicle Details
        </Typography>
        <Divider sx={{ mt: 2, mb: 2 }} />
        <Stack direction='row' justifyContent='space-between' spacing={2} sx={{ margin: 2 }}>
          <Stack flexShrink={0}>
            <Typography fontWeight='bold'>VEHICLE</Typography>
            <Typography>{selectedVehicleType?.description1}</Typography>
            <Typography>{selectedVehicleType?.description2}</Typography>
          </Stack>
          <Box>
            <img
              src={selectedVehicleType?.image}
              alt={`${selectedVehicleType?.name} vehicle image`}
              style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
            />
          </Box>
        </Stack>
      </Paper>
      <Paper>
        <Typography variant='h5' sx={{ margin: 2 }}>
          Payment Information
        </Typography>
        <Divider sx={{ mt: 2, mb: 2 }} />
        <Box sx={{ margin: 2 }}>
          <TextField
            defaultValue={email.value}
            fullWidth
            label='Email'
            name='email'
            onChange={resetErrors}
            {...(email.error && { error: true, helperText: email.error })}
          />
        </Box>
      </Paper>
      {isLoading && (
        <Backdrop open sx={{ zIndex: theme.zIndex.drawer + 1 }}>
          <CircularProgress />
        </Backdrop>
      )}
      {!isLoading && error && <FormLabel error>{formatError(error)}</FormLabel>}
    </Stack>
  );
};

export default ReviewAndCheckoutForm;
