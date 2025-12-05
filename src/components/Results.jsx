import { useEffect, useState, useRef } from "react";
import { useSoundEffects } from "../hooks/useSoundEffects";
import "./Results.css";

function Results({ results, onReset }) {
  const [visibleGroups, setVisibleGroups] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const timeoutsRef = useRef([]);
  const hasPlayedFanfare = useRef(false);
  
  const { playClick, playComplete } = useSoundEffects();

  useEffect(() => {
    // Clear any existing timeouts from previous renders
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];

    // Reset state when results change
    setVisibleGroups([]);
    setShowConfetti(false);
    
    // Play completion fanfare (only once per results view)
    if (!hasPlayedFanfare.current && results.length > 0) {
      playComplete();
      hasPlayedFanfare.current = true;
    }

    // Stagger the reveal of each group
    results.forEach((_, index) => {
      const timeoutId = setTimeout(() => {
        setVisibleGroups((prev) => [...prev, index]);
      }, index * 400);
      timeoutsRef.current.push(timeoutId);
    });

    // Show confetti after all groups are revealed
    const confettiTimeoutId = setTimeout(() => {
      setShowConfetti(true);
    }, results.length * 400 + 500);
    timeoutsRef.current.push(confettiTimeoutId);

    // Cleanup function to clear all timeouts on unmount or re-render
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };
  }, [results, playComplete]);

  return (
    <div className="results">
      {showConfetti && <Confetti />}

      <div className="results-header">
        <h2 className="results-title">The Tributes Have Been Chosen</h2>
        <p className="results-subtitle">May the odds be ever in their favor</p>
      </div>

      <div className="results-grid">
        {results.map((group, index) => (
          <div key={group.id} className={`result-card ${visibleGroups.includes(index) ? "visible" : ""}`} style={{ "--index": index }}>
            <div className="result-card-header">
              <span className="district-badge">{index + 1}</span>
              <h3 className="district-title">{group.name}</h3>
            </div>
            <div className="tributes-list">
              {group.picks.map((name, pickIndex) => (
                <div key={`${name}-${pickIndex}`} className="tribute-item" style={{ "--pick-index": pickIndex }}>
                  <span className="tribute-icon">⚔</span>
                  <span className="tribute-name">{name}</span>
                </div>
              ))}
            </div>
            <div className="card-flourish"></div>
          </div>
        ))}
      </div>

      <div className="results-actions">
        <button className="reset-btn" onClick={() => { playClick(); onReset(); }}>
          <span className="reset-btn-text">New Reaping</span>
          <span className="reset-btn-icon">🔄</span>
        </button>
      </div>
    </div>
  );
}

function Confetti() {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 3 + Math.random() * 2,
    color: ["var(--gold)", "var(--gold-light)", "var(--crimson)", "var(--ember)"][Math.floor(Math.random() * 4)],
    size: 4 + Math.random() * 8,
    rotation: Math.random() * 360,
  }));

  return (
    <div className="confetti-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            "--x": `${p.x}%`,
            "--delay": `${p.delay}s`,
            "--duration": `${p.duration}s`,
            "--color": p.color,
            "--size": `${p.size}px`,
            "--rotation": `${p.rotation}deg`,
          }}
        />
      ))}
    </div>
  );
}

export default Results;
