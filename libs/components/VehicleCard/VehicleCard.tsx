import { memo } from 'react';

import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  FormControlLabel,
  Radio,
  Stack,
  Typography,
} from '@mui/material';

type Props = {
  image: string;
  isAvailable?: boolean;
  name: string;
  price: string;
  totalCost: string;
  type: string;
};

const VehicleCard: React.FC<React.PropsWithChildren<Props>> = (props) => {
  const { image, isAvailable, name, price, totalCost, type } = props;

  return (
    <FormControlLabel
      value={type}
      control={<Radio disabled={!isAvailable} sx={{ display: 'none' }} />}
      sx={{
        '.MuiFormControlLabel-label': {
          border: '2px solid transparent',
          borderRadius: 1,
          width: '100%',
        },
        '.Mui-checked + .MuiFormControlLabel-label': {
          borderColor: 'primary.main',
        },
      }}
      label={
        <Card
          sx={{
            height: '100%',
            position: 'relative',
            ...(isAvailable && {
              '&:hover': {
                backgroundColor: 'action.hover',
              },
            }),
          }}
        >
          <CardMedia
            component='img'
            height='140'
            image={image}
            alt={`${name} vehicle image`}
            sx={{ objectFit: 'contain' }}
          />
          <CardContent>
            <Stack spacing={2}>
              <Typography component='span' variant='h5'>
                {name}
              </Typography>
              <Divider />
              <Stack direction='row' justifyContent='space-between'>
                <Stack alignItems='center'>
                  <Typography component='span' variant='h5'>
                    {price}
                  </Typography>
                  <Typography component='span' variant='body2' sx={{ color: 'text.secondary' }}>
                    Per day
                  </Typography>
                </Stack>
                <Divider orientation='vertical' flexItem />
                <Stack alignItems='center'>
                  <Typography component='span' variant='h5'>
                    {totalCost}
                  </Typography>
                  <Typography component='span' variant='body2' sx={{ color: 'text.secondary' }}>
                    Total
                  </Typography>
                </Stack>
              </Stack>
            </Stack>
          </CardContent>
          {!isAvailable && (
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#303030a8',
              }}
            >
              <Chip
                color='error'
                label='UNAVAILABLE'
                sx={{ transform: 'rotate(45deg)' }}
                variant='outlined'
              />
            </Box>
          )}
        </Card>
      }
    />
  );
};

export default memo(VehicleCard);
