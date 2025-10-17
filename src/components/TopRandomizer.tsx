import { useState } from "react";
import type { CommunityData } from "./CommunityRandomizer";

interface TopRandomizerProps {
  data: CommunityData[];
  onTopHorses?: (horses: string[]) => void;
}

const TopRandomizer = ({ data, onTopHorses }: TopRandomizerProps) => {
  const [topHorses, setTopHorses] = useState<string[]>([]);

  const handleRollTop10 = () => {
    if (!data || data.length === 0) {
      alert("No data from CommunityRandomizer yet!");
      return;
    }

    // Collect all horses from all communities
    const allHorses = data.flatMap((d) => d.lines);
    if (allHorses.length === 0) {
      alert("No horses available to randomize!");
      return;
    }

    // Start by selecting one from each community (if available)
    const selected: string[] = [];
    for (const { lines } of data) {
      if (lines.length > 0) {
        const randomIndex = Math.floor(Math.random() * lines.length);
        selected.push(lines[randomIndex]);
      }
    }

    // Shuffle all horses and fill until we have up to 10 (or all horses if <10)
    const shuffledAll = [...allHorses].sort(() => Math.random() - 0.5);
    for (const horse of shuffledAll) {
      if (selected.length >= Math.min(10, allHorses.length)) break;
      if (!selected.includes(horse)) selected.push(horse);
    }

    // Shuffle final list
    const shuffled = [...selected].sort(() => Math.random() - 0.5);
    setTopHorses(shuffled);

    if (onTopHorses) onTopHorses(shuffled);
  };

  return (
    <section className="top-randomizer p-4 space-y-4">
      <button
        onClick={handleRollTop10}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Roll Top 10 Horses
      </button>

      {topHorses.length > 0 && (
        <div className="top-output mt-4">
          <h3 className="font-bold text-lg mb-2">
            Top {topHorses.length} Horses
          </h3>
          <div className="space-y-1">
            {topHorses.map((line, i) => (
              <div key={i} dangerouslySetInnerHTML={{ __html: line }} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default TopRandomizer;
