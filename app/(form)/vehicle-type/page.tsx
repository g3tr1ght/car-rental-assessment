'use client';

import { FormControl, FormLabel, RadioGroup, Skeleton, Stack } from '@mui/material';
import { useSelector } from 'react-redux';

import { VehicleCard } from '@/libs/components/VehicleCard';
import { selectVehicleType, useVehicleTypes } from '@/libs/services/reservation';
import { formatError } from '@/libs/utils/error';

const findFirstAvailableVehicleType = <T extends { isAvailable?: boolean; type: string }>(
  data: T[] | undefined,
): T['type'] | undefined => data?.find((item) => item.isAvailable)?.type;

const VehicleTypeForm: React.FC = () => {
  const vehicleType = useSelector(selectVehicleType);
  const { data, error, isLoading } = useVehicleTypes();
  const firstAvailableVehicleType = findFirstAvailableVehicleType(data);
  const defaultValue = vehicleType.value || firstAvailableVehicleType;

  return (
    <Stack spacing={2} sx={{ pt: 2 }}>
      <FormControl>
        <RadioGroup key={defaultValue} name='vehicleType' defaultValue={defaultValue}>
          <Stack spacing={1}>
            {isLoading ? (
              <Skeleton sx={{ height: 300 }} animation='wave' variant='rounded' />
            ) : error ? (
              <FormLabel error>{formatError(error)}</FormLabel>
            ) : data ? (
              data.map((vehicle) => {
                return <VehicleCard key={vehicle.type} {...vehicle} />;
              })
            ) : (
              ''
            )}
          </Stack>
        </RadioGroup>
      </FormControl>
      {vehicleType.error && <FormLabel error>{vehicleType.error}</FormLabel>}
    </Stack>
  );
};

export default VehicleTypeForm;
