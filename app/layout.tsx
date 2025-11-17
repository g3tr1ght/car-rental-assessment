import type { Metadata } from 'next';
import { ViewTransition } from 'react';

import { Container, Paper, Typography } from '@mui/material';

import Providers from '@/app/Providers';

export const metadata: Metadata = {
  title: 'Margin Carl Rental',
  description: 'Very basic car rental application.',
};

const RootLayout: React.FC<React.PropsWithChildren> = (props) => {
  const { children } = props;

  return (
    <html lang='en'>
      <body>
        <Providers>
          <Container maxWidth='md' sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
              <Typography variant='h4' component='h1' gutterBottom>
                Margin Carl Rental
              </Typography>
              <ViewTransition>{children}</ViewTransition>
            </Paper>
          </Container>
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
