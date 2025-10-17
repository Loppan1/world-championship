import { useMemo, useState } from "react";

interface Props {
  overallTopHorses: string[];
  communityTopHorses: string[];
  otherHorses: string[];
  communityPlaced: boolean;
  communityTopsPlaced: boolean;
}

const Placements = ({
  overallTopHorses,
  communityTopHorses,
  otherHorses,
  communityPlaced,
  communityTopsPlaced,
}: Props) => {
  const [copied, setCopied] = useState(false);

  const remainingCommunityTops = useMemo(() => {
    return communityTopHorses.filter((h) => !overallTopHorses.includes(h));
  }, [communityTopHorses, overallTopHorses]);

  const placementList = useMemo(() => {
    const list: (string | null)[] = [];

    // 11–(10 + remaining community tops)
    if (communityTopsPlaced && remainingCommunityTops.length > 0) {
      list.push(...remainingCommunityTops);
    }

    // Next placements: other horses after community top placements
    if (communityPlaced && otherHorses.length > 0) {
      list.push(...otherHorses);
    }

    return list;
  }, [
    overallTopHorses,
    remainingCommunityTops,
    otherHorses,
    communityPlaced,
    communityTopsPlaced,
  ]);

  const handleCopy = async () => {
    const startNumber = 11;
    const text = placementList
      .map((entry, idx) => {
        const number = startNumber + idx;
        const content = entry ?? "TBD";
        const plain =
          typeof content === "string"
            ? content.replace(/<[^>]+>/g, "")
            : String(content);
        return `${number}. ${plain}`;
      })
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  if (placementList.length === 0) return null;

  return (
    <section className="placements">
      <div className="flex justify-between items-center">
        <button
          onClick={handleCopy}
          className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
        >
          {copied ? "Copied!" : "Copy Placements"}
        </button>
      </div>

      <ol start={11} className="list-decimal pl-5 space-y-1">
        {placementList.map((entry, idx) => {
          const isCommunityTop =
            idx < remainingCommunityTops.length && communityTopsPlaced;
          return (
            <li
              key={idx}
              className={`${
                isCommunityTop ? "text-blue-500 font-semibold" : "text-gray-800"
              }`}
            >
              {entry ? (
                <span dangerouslySetInnerHTML={{ __html: entry }} />
              ) : (
                <span className="text-gray-400">TBD</span>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default Placements;
