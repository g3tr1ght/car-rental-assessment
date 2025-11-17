'use client';

import { Box, Button, Divider, Paper, Stack, Typography } from '@mui/material';
import dayjs from 'dayjs';

import { useCreateReservation } from '@/libs/services/reservation';

const Success: React.FC = () => {
  const { result } = useCreateReservation();

  if (!result.data)
    return (
      <Button href='/' variant='contained'>
        Start Over
      </Button>
    );

  const { id, email, name, startDateTime, endDateTime, price, totalCost } = result.data;
  const startDate = dayjs(startDateTime).format('dddd, MMM DD, YYYY');
  const startTime = dayjs(startDateTime).format('hh:mm A');

  const endDate = dayjs(endDateTime).format('dddd, MMM DD, YYYY');
  const endTime = dayjs(endDateTime).format('hh:mm A');

  return (
    <Stack spacing={3} sx={{ pt: 2 }}>
      <Typography variant='h4' sx={{ margin: 2 }}>
        Your car rental reservation is confirmed!
      </Typography>
      <Paper>
        <Typography variant='h5' sx={{ margin: 2 }}>
          Reservation Details
        </Typography>
        <Divider sx={{ mt: 2, mb: 2 }} />
        <Box sx={{ margin: 2 }}>
          <Typography>Reservation Number: {id}</Typography>
          <Typography>Customer Email: {email}</Typography>
          <Typography>Vehicle Type: {name}</Typography>
          <Typography>Price: {price} per day</Typography>
          <Typography>Total Cost: {totalCost}</Typography>
        </Box>
      </Paper>
      <Paper>
        <Typography variant='h5' sx={{ margin: 2 }}>
          Pick-Up Information
        </Typography>
        <Divider sx={{ mt: 2, mb: 2 }} />
        <Box sx={{ margin: 2 }}>
          <Typography>Pick-Up Location: Boston Logan International Airport</Typography>
          <Typography>Pick-Up Date: {startDate}</Typography>
          <Typography>Pick-Up Time: {startTime}</Typography>
        </Box>
      </Paper>
      <Paper>
        <Typography variant='h5' sx={{ margin: 2 }}>
          Drop-Off Information
        </Typography>
        <Divider sx={{ mt: 2, mb: 2 }} />
        <Box sx={{ margin: 2 }}>
          <Typography>Drop-Off Location: Boston Logan International Airport</Typography>
          <Typography>Drop-Off Date: {endDate}</Typography>
          <Typography>Drop-Off Time: {endTime}</Typography>
        </Box>
      </Paper>
      <Paper>
        <Typography variant='h5' sx={{ margin: 2 }}>
          Important Information
        </Typography>
        <Divider sx={{ mt: 2, mb: 2 }} />
        <Box sx={{ margin: 2 }}>
          <Typography>Key terms and conditions or a link to the full policy.</Typography>
          <Typography>Items to bring, such as a drivers license and credit card.</Typography>
          <Typography>
            For questions, contact customer service at 800-MARGIN or carl@margin.com.
          </Typography>
          <Typography>
            We appreciate you choosing Margin Carl Rental and hope you have a safe trip.
          </Typography>
        </Box>
      </Paper>
      <Button href='/' variant='contained'>
        Start Over
      </Button>
    </Stack>
  );
};

export default Success;
