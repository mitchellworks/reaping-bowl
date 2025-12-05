import { useState, useCallback } from "react";
import Header from "./components/Header";
import SetupPanel from "./components/SetupPanel";
import ReapingCeremony from "./components/ReapingCeremony";
import Results from "./components/Results";
import AudioPlayer from "./components/AudioPlayer";
import "./App.css";

function App() {
  const [phase, setPhase] = useState("setup"); // 'setup' | 'ceremony' | 'results'
  const [names, setNames] = useState([]);
  const [groups, setGroups] = useState([{ id: 1, name: "District 1", picks: [] }]);
  const [picksPerGroup, setPicksPerGroup] = useState(1);
  const [results, setResults] = useState([]);
  const [currentPickIndex, setCurrentPickIndex] = useState(0);
  const [remainingNames, setRemainingNames] = useState([]);
  const [setupKey, setSetupKey] = useState(0); // Key to force SetupPanel remount on reset

  const handleStartCeremony = useCallback(() => {
    if (names.length === 0) return;
    const totalPicks = groups.length * picksPerGroup;
    if (totalPicks > names.length) {
      alert(`Not enough names! You have ${names.length} names but need ${totalPicks} picks.`);
      return;
    }

    // Initialize remaining names pool
    setRemainingNames([...names]);
    setResults(groups.map((g) => ({ ...g, picks: [] })));
    setCurrentPickIndex(0);
    setPhase("ceremony");
  }, [names, groups, picksPerGroup]);

  const handlePickComplete = useCallback(
    (pickedName, groupIndex) => {
      setRemainingNames((prev) => prev.filter((n) => n !== pickedName));
      setResults((prev) => {
        const newResults = [...prev];
        newResults[groupIndex] = {
          ...newResults[groupIndex],
          picks: [...newResults[groupIndex].picks, pickedName],
        };
        return newResults;
      });

      const nextPick = currentPickIndex + 1;
      const totalPicks = groups.length * picksPerGroup;

      if (nextPick >= totalPicks) {
        // All picks complete, show results after a delay
        setTimeout(() => setPhase("results"), 1500);
      } else {
        setCurrentPickIndex(nextPick);
      }
    },
    [currentPickIndex, groups.length, picksPerGroup]
  );

  const handleReset = useCallback(() => {
    setPhase("setup");
    setNames([]);
    setGroups([{ id: 1, name: "District 1", picks: [] }]);
    setPicksPerGroup(1);
    setResults([]);
    setCurrentPickIndex(0);
    setRemainingNames([]);
    setSetupKey((prev) => prev + 1); // Force SetupPanel to remount with fresh local state
  }, []);

  const currentGroupIndex = currentPickIndex % groups.length;
  const currentPickInGroup = Math.floor(currentPickIndex / groups.length) + 1;

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        {phase === "setup" && <SetupPanel key={setupKey} names={names} setNames={setNames} groups={groups} setGroups={setGroups} picksPerGroup={picksPerGroup} setPicksPerGroup={setPicksPerGroup} onStartCeremony={handleStartCeremony} />}

        {phase === "ceremony" && <ReapingCeremony remainingNames={remainingNames} currentGroup={groups[currentGroupIndex]} currentGroupIndex={currentGroupIndex} currentPickInGroup={currentPickInGroup} totalPicksPerGroup={picksPerGroup} onPickComplete={handlePickComplete} />}

        {phase === "results" && <Results results={results} onReset={handleReset} />}
      </main>

      <footer className="footer">
        <p>May the odds be ever in your favor</p>
      </footer>

      <AudioPlayer />
    </div>
  );
}

export default App;
