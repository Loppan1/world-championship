import { useState } from "react";

interface EventRandomizerProps {
  topHorses: string[];
  onFinalResults?: (results: string[]) => void;
}

interface Event {
  name: string;
  scorer: () => any;
}

interface ScoredHorse {
  horse: string;
  score?: number;
  faults?: number;
  time?: number;
  displayTime?: string;
}

const hoursToHMS = (hours: number) => {
  const h = Math.floor(hours);
  const m = Math.floor((hours - h) * 60);
  const s = Math.floor(((hours - h) * 60 - m) * 60);
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s
    .toString()
    .padStart(2, "0")}`;
};

const minutesToMS = (minutes: number) => {
  const totalSeconds = minutes * 60;
  const m = Math.floor(totalSeconds / 60);
  const s = Math.floor(totalSeconds % 60);
  const ms = Math.floor((totalSeconds * 1000) % 1000);

  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}.${ms
    .toString()
    .padStart(3, "0")}`;
};

const EVENTS: Event[] = [
  {
    name: "Dressage",
    scorer: () => parseFloat((Math.random() * (92 - 75) + 75).toFixed(2)),
  },
  {
    name: "Endurance",
    scorer: () => {
      const timeHours = Math.random() * (18 - 16) + 16;
      return { time: timeHours, display: hoursToHMS(timeHours) };
    },
  },
  {
    name: "Eventing",
    scorer: () => parseFloat((Math.random() * (75 - 25) + 25).toFixed(1)),
  },
  {
    name: "Show Jumping",
    scorer: () => {
      const faultsOptions = [0, 0, 0, 0, 4, 4, 4, 8, 8, 12];
      const faults =
        faultsOptions[Math.floor(Math.random() * faultsOptions.length)];
      const time = parseFloat((Math.random() * (80 - 65) + 65).toFixed(2));
      return { faults, time };
    },
  },
  {
    name: "Barrel Racing",
    scorer: () => parseFloat((Math.random() * (20 - 16) + 16).toFixed(3)),
  },
  {
    name: "Dummy Roping",
    scorer: () => parseFloat((Math.random() * (8 - 4) + 4).toFixed(3)),
  },
  {
    name: "Western Points",
    scorer: () => {
      const min = 210,
        max = 246,
        step = 0.5;
      const steps = Math.floor((max - min) / step) + 1;
      const value = min + step * Math.floor(Math.random() * steps);
      return parseFloat(value.toFixed(1));
    },
  },
  {
    name: "Trot Racing A Pony",
    scorer: () => {
      const timeMinutes = Math.random() * (3 - 2.1) + 2.1;
      return { time: timeMinutes, display: minutesToMS(timeMinutes) };
    },
  },
  {
    name: "Trot Racing B Pony",
    scorer: () => {
      const timeMinutes = Math.random() * (2 - 0.6) + 0.6;
      return { time: timeMinutes, display: minutesToMS(timeMinutes) };
    },
  },
  {
    name: "Trot Racing Cold/Finn",
    scorer: () => {
      const timeMinutes = Math.random() * (0.6 - 0.4) + 0.4;
      return { time: timeMinutes, display: minutesToMS(timeMinutes) };
    },
  },
  {
    name: "Trot Racing Standard",
    scorer: () => {
      const timeMinutes = Math.random() * (0.4 - 0.3) + 0.3;
      return { time: timeMinutes, display: minutesToMS(timeMinutes) };
    },
  },
  {
    name: "Flat Racing Thoroughbred",
    scorer: () => {
      const timeMinutes = Math.random() * (2.7 - 2.4) + 2.4;
      return { time: timeMinutes, display: minutesToMS(timeMinutes) };
    },
  },
  {
    name: "Flat Racing Others",
    scorer: () => {
      const timeMinutes = Math.random() * (1.9 - 1.5) + 1.5;
      return { time: timeMinutes, display: minutesToMS(timeMinutes) };
    },
  },
  {
    name: "Flat Racing Ponies",
    scorer: () => {
      const timeMinutes = Math.random() * (1.9 - 1.4) + 1.4;
      return { time: timeMinutes, display: minutesToMS(timeMinutes) };
    },
  },
  {
    name: "Steeplechase",
    scorer: () => {
      const timeMinutes = Math.random() * (5.5 - 4.9) + 4.9;
      return { time: timeMinutes, display: minutesToMS(timeMinutes) };
    },
  },
  {
    name: "Gaited Pleasure",
    scorer: () => parseFloat((Math.random() * (95 - 80) + 80).toFixed(2)),
  },
  {
    name: "Icelandic",
    scorer: () => parseFloat((Math.random() * (8 - 6) + 6).toFixed(3)),
  },
  {
    name: "Driving Singles",
    scorer: () => parseFloat((Math.random() * (200 - 120) + 120).toFixed(2)),
  },
  { name: "Draft Horse Pulling", scorer: () => Math.random() * 100 },
  { name: "Working Equitation", scorer: () => Math.random() * 100 },
];

const EventRandomizer = ({
  topHorses,
  onFinalResults,
}: EventRandomizerProps) => {
  const [selectedEvent, setSelectedEvent] = useState<Event>(EVENTS[0]);
  const [scoredHorses, setScoredHorses] = useState<ScoredHorse[]>([]);
  const [nextIndex, setNextIndex] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  const handleScoreNext = () => {
    if (nextIndex >= topHorses.length) return;

    const horse = topHorses[nextIndex];
    const newList = [...scoredHorses];

    if (selectedEvent.name === "Show Jumping") {
      const result = selectedEvent.scorer();
      newList.push({ horse, faults: result.faults, time: result.time });
      newList.sort((a, b) => {
        if (a.faults! !== b.faults!) return a.faults! - b.faults!;
        return a.time! - b.time!;
      });
    } else if (
      [
        "Endurance",
        "Trot Racing A Pony",
        "Trot Racing B Pony",
        "Trot Racing Cold/Finn",
        "Trot Racing Standard",
        "Flat Racing Thoroughbred",
        "Flat Racing Others",
        "Flat Racing Ponies",
        "Steeplechase",
      ].includes(selectedEvent.name)
    ) {
      const result = selectedEvent.scorer();
      newList.push({ horse, time: result.time, displayTime: result.display });
      newList.sort((a, b) => a.time! - b.time!);
    } else if (
      ["Eventing", "Barrel Racing", "Dummy Roping", "Driving Singles"].includes(
        selectedEvent.name
      )
    ) {
      const result = selectedEvent.scorer();
      newList.push({ horse, score: result });
      newList.sort((a, b) => a.score! - b.score!);
    } else {
      const result = selectedEvent.scorer();
      newList.push({ horse, score: result });
      newList.sort((a, b) => b.score! - a.score!);
    }

    setScoredHorses(newList);
    setNextIndex(nextIndex + 1);

    if (nextIndex + 1 === topHorses.length && onFinalResults) {
      const placements = newList.map(
        (h) =>
          `<div>${h.horse} - ${
            h.displayTime
              ? h.displayTime
              : h.faults !== undefined
              ? `${h.faults} faults, ${h.time}s`
              : h.score !== undefined
              ? h.score
              : ""
          }</div>`
      );
      onFinalResults(placements);
    }
  };

  const handleReset = () => {
    setScoredHorses([]);
    setNextIndex(0);
    setCopied(false);
  };

  const handleCopy = async () => {
    const text = scoredHorses
      .map((h, i) => {
        const rank = i + 1;
        const details = h.displayTime
          ? h.displayTime
          : h.faults !== undefined
          ? `${h.faults} faults, ${h.time}s`
          : h.score !== undefined
          ? h.score
          : "";
        const plainHorse = h.horse.replace(/<[^>]+>/g, "");
        return `${rank}. ${plainHorse} - ${details}`;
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

  return (
    <section className="event-randomizer">
      <div className="event-selection">
        <label>
          Event:
          <select
            value={selectedEvent.name}
            onChange={(e) =>
              setSelectedEvent(
                EVENTS.find((ev) => ev.name === e.target.value) || EVENTS[0]
              )
            }
            className="ml-2 border rounded p-1"
          >
            {EVENTS.map((ev) => (
              <option key={ev.name} value={ev.name}>
                {ev.name}
              </option>
            ))}
          </select>
        </label>

        <button
          onClick={handleScoreNext}
          className="next-button"
          disabled={nextIndex >= topHorses.length}
        >
          Score Next Horse
        </button>

        <button onClick={handleReset} className="reset-button">
          Reset
        </button>
      </div>

      {scoredHorses.length > 0 && (
        <ol className="list-decimal pl-5 mt-4 space-y-1">
          {scoredHorses.map((h, i) => (
            <li key={i}>
              <span dangerouslySetInnerHTML={{ __html: h.horse }} />{" "}
              {selectedEvent.name === "Endurance" ||
              selectedEvent.name === "Trot Racing A Pony" ||
              selectedEvent.name === "Trot Racing B Pony" ||
              selectedEvent.name === "Trot Racing Cold/Finn" ||
              selectedEvent.name === "Trot Racing Standard" ||
              selectedEvent.name === "Flat Racing Thoroughbred" ||
              selectedEvent.name === "Flat Racing Others" ||
              selectedEvent.name === "Flat Racing Ponies" ||
              selectedEvent.name === "Steeplechase" ? (
                <>{h.displayTime}</>
              ) : selectedEvent.name === "Show Jumping" ? (
                <>
                  {h.faults} faults - {h.time}s
                </>
              ) : selectedEvent.name === "Dressage" ||
                selectedEvent.name === "Gaited Pleasure" ? (
                <>
                  <strong>{h.score}%</strong>
                </>
              ) : selectedEvent.name === "Barrel Racing" ||
                selectedEvent.name === "Dummy Roping" ? (
                <>
                  <strong>{h.score}s</strong>
                </>
              ) : (
                <strong>{h.score}</strong>
              )}
            </li>
          ))}
        </ol>
      )}

      {scoredHorses.length > 0 && (
        <button onClick={handleCopy} className="copy-button">
          {copied ? "Copied!" : "Copy Results"}
        </button>
      )}
    </section>
  );
};

export default EventRandomizer;
