import Hero from '../components/home/Hero';
import QuickStats from '../components/home/QuickStats';
import AboutSnippet from '../components/home/AboutSnippet';
import CorePillars from '../components/home/CorePillars';
import CommunityShowcase from '../components/common/CommunityShowcase';
import FeaturedProgrammes from '../components/home/FeaturedProgrammes';
import LatestDevotionals from '../components/home/LatestDevotionals';
import Testimonials from '../components/home/Testimonials';
import CTABanner from '../components/home/CTABanner';

const Home = () => {
  return (
    <>
      <Hero />
      <QuickStats />
      <AboutSnippet />
      <CorePillars />
      <CommunityShowcase limit={4} bgClass="bg-white" columnsClass="sm:grid-cols-2 lg:grid-cols-4" />
      <FeaturedProgrammes />
      <LatestDevotionals />
      <Testimonials />
      <CTABanner />
    </>
  );
};

export default Home;
