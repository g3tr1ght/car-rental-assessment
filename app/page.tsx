import { redirect } from 'next/navigation';

import { steps } from '@/app/(form)/steps';

const Home: React.FC = () => {
  redirect(steps[0].path);
};

export default Home;
