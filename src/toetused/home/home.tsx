import { HomeGuide } from './home-guide';
import { HomeHero } from './home-hero';
import { HomeServices } from './home-services';
import { HomeSuccessStories } from './home-success-stories';

export const Home = () => (
  <>
    <HomeHero />
    <HomeServices />
    <HomeGuide />
    <HomeSuccessStories />
  </>
);
