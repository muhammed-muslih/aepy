import OurStoryHero from "./components/ourStoryHero/OurStoryHero";
import FounderStory from "./components/founderStory/FounderStory";
import RailwayVision from "./components/railwayVision/RailwayVision";
import GrowingWithMiraj from "./components/growingWithMiraj/GrowingWithMiraj";
import LegacyContinued from "./components/legacyContinued/LegacyContinued";
import TraditionThatLivesOn from "./components/traditionThatLivesOn/TraditionThatLivesOn";

const OurStoryPage = () => {
  return (
    <main>
      <OurStoryHero />
      <FounderStory />
      <RailwayVision />
      <GrowingWithMiraj />
      <LegacyContinued />
      <TraditionThatLivesOn />
    </main>
  );
};

export default OurStoryPage;
