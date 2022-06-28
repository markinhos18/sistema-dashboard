import type { NextPage } from 'next';
import Auth from './auth/login/basic';

const Home: NextPage = () => {
  return <Auth />;
};

export default Home;
