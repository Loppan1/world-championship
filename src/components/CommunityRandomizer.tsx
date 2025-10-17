import { useState } from "react";

export interface CommunityData {
  community: string;
  lines: string[];
}

interface CommunityRandomizerProps {
  onRandomized?: (data: CommunityData[]) => void;
  onAllHorses?: (data: { topHorses: string[]; otherHorses: string[] }) => void;
}

const CommunityRandomizer = ({
  onRandomized,
  onAllHorses,
}: CommunityRandomizerProps) => {
  const [input, setInput] = useState<string>("");
  const [output, setOutput] = useState<CommunityData[]>([]);

  const handleRandomize = () => {
    const lines = input
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const communityMap: Record<string, string[]> = {};

    for (const line of lines) {
      const match = line.match(/^\(([^)]+)\)/);
      if (match) {
        const communityName = match[1].trim();
        if (!communityMap[communityName]) communityMap[communityName] = [];
        communityMap[communityName].push(line);
      }
    }

    const result: CommunityData[] = [];
    const allTop: string[] = [];
    const allOthers: string[] = [];

    for (const [community, communityLines] of Object.entries(communityMap)) {
      const shuffled = [...communityLines].sort(() => Math.random() - 0.5);
      const topHorses = shuffled.slice(0, 10);
      const others = shuffled.slice(10);

      result.push({ community, lines: topHorses });

      allTop.push(...topHorses);
      allOthers.push(...others);
    }

    // Randomize the rest for global placements
    const randomizedOthers = allOthers.sort(() => Math.random() - 0.5);

    setOutput(result);
    onRandomized?.(result);
    onAllHorses?.({ topHorses: allTop, otherHorses: randomizedOthers });
  };

  return (
    <section className="community-randomizer">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste entire list here"
        rows={10}
        className="w-full border p-2 rounded font-mono text-sm"
      />

      <div className="flex items-center gap-4">
        <button
          onClick={handleRandomize}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Randomize Communities
        </button>
      </div>

      <div className="community-output">
        {output.map(({ community, lines }) => (
          <div key={community}>
            <h3>--- {community} ---</h3>
            <div className="list-disc pl-5 space-y-1">
              {lines.map((line, i) => (
                <div key={i} dangerouslySetInnerHTML={{ __html: line }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CommunityRandomizer;
