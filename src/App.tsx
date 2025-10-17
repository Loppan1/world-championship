import { useState } from "react";
import "./App.css";
import CommunityRandomizer, {
  type CommunityData,
} from "./components/CommunityRandomizer";
import TopRandomizer from "./components/TopRandomizer";
import EventRandomizer from "./components/EventRandomizer";
import Placements from "./components/Placements";
import AccordionWrapper from "./components/AccordionWrapper";

function App() {
  const [communityData, setCommunityData] = useState<CommunityData[]>([]);
  const [communityTopHorses, setCommunityTopHorses] = useState<string[]>([]);
  const [overallTopHorses, setOverallTopHorses] = useState<string[]>([]);
  const [otherHorses, setOtherHorses] = useState<string[]>([]);

  const [communityPlaced, setCommunityPlaced] = useState(false);
  const [communityTopsPlaced, setCommunityTopsPlaced] = useState(false);

  return (
    <div className="wrapper">
      <div className="front-page">
        <AccordionWrapper title="Community Randomizer">
          <CommunityRandomizer
            onAllHorses={({ topHorses, otherHorses }) => {
              setCommunityTopHorses(topHorses);
              setOtherHorses(otherHorses);
              setCommunityPlaced(true);
              setCommunityTopsPlaced(false);
            }}
            onRandomized={setCommunityData}
          />
        </AccordionWrapper>

        <AccordionWrapper title="Top Randomizer">
          <TopRandomizer
            data={communityData}
            onTopHorses={(top) => {
              setOverallTopHorses(top);
              setCommunityTopsPlaced(true);
            }}
          />
        </AccordionWrapper>

        <AccordionWrapper title="Event Randomizer">
          <EventRandomizer topHorses={overallTopHorses} />
        </AccordionWrapper>

        <AccordionWrapper title="All Placements">
          <Placements
            overallTopHorses={overallTopHorses}
            communityTopHorses={communityTopHorses}
            otherHorses={otherHorses}
            communityPlaced={communityPlaced}
            communityTopsPlaced={communityTopsPlaced}
          />
        </AccordionWrapper>
      </div>
    </div>
  );
}

export default App;
