import { useState, useEffect, useCallback, useRef } from 'react'
import './ReapingCeremony.css'

function ReapingCeremony({
  remainingNames,
  currentGroup,
  currentGroupIndex,
  currentPickInGroup,
  totalPicksPerGroup,
  onPickComplete
}) {
  const [phase, setPhase] = useState('ready') // 'ready' | 'reaching' | 'swirling' | 'revealing' | 'revealed'
  const [selectedName, setSelectedName] = useState(null)
  const [swirlingNames, setSwirlingNames] = useState([])
  const bowlRef = useRef(null)

  // Generate swirling name positions
  useEffect(() => {
    if (remainingNames.length > 0) {
      const positions = remainingNames.map((name, i) => ({
        name,
        id: `${name}-${i}`,
        angle: (360 / remainingNames.length) * i,
        radius: 30 + Math.random() * 20,
        speed: 0.5 + Math.random() * 0.5,
        delay: Math.random() * 2,
        size: 0.7 + Math.random() * 0.4
      }))
      setSwirlingNames(positions)
    }
  }, [remainingNames])

  const handleDraw = useCallback(() => {
    if (phase !== 'ready' || remainingNames.length === 0) return

    setPhase('reaching')

    // Hand reaching animation
    setTimeout(() => {
      setPhase('swirling')
      
      // Speed up swirling, then select
      setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * remainingNames.length)
        const picked = remainingNames[randomIndex]
        setSelectedName(picked)
        setPhase('revealing')

        // Show the revealed name
        setTimeout(() => {
          setPhase('revealed')
          
          // Complete and reset after showing
          setTimeout(() => {
            onPickComplete(picked, currentGroupIndex)
            setSelectedName(null)
            setPhase('ready')
          }, 2000)
        }, 1500)
      }, 2000)
    }, 800)
  }, [phase, remainingNames, currentGroupIndex, onPickComplete])

  return (
    <div className="reaping-ceremony">
      <div className="ceremony-header">
        <h2 className="district-name">{currentGroup.name}</h2>
        <p className="pick-count">
          Tribute {currentPickInGroup} of {totalPicksPerGroup}
        </p>
      </div>

      <div className="bowl-container" ref={bowlRef}>
        {/* The reaping bowl */}
        <div className={`reaping-bowl ${phase}`}>
          <div className="bowl-outer">
            <div className="bowl-inner">
              {/* Swirling names */}
              <div className={`names-vortex ${phase}`}>
                {swirlingNames.map((item) => (
                  <div
                    key={item.id}
                    className={`swirling-name ${phase} ${selectedName === item.name ? 'selected' : ''}`}
                    style={{
                      '--angle': `${item.angle}deg`,
                      '--radius': `${item.radius}%`,
                      '--speed': `${item.speed}s`,
                      '--delay': `${item.delay}s`,
                      '--size': item.size
                    }}
                  >
                    <span className="name-slip">{item.name}</span>
                  </div>
                ))}
              </div>
              
              {/* Bowl glow effect */}
              <div className="bowl-glow"></div>
            </div>
          </div>
          
          {/* The reaching hand */}
          <div className={`reaching-hand ${phase}`}>
            <svg viewBox="0 0 100 150" className="hand-svg">
              <path
                className="hand-path"
                d="M45 150 L45 100 Q45 85 35 80 L35 50 Q35 45 40 45 L40 30 Q40 25 45 25 L45 20 Q45 15 50 15 L50 25 Q55 25 55 30 L55 45 Q60 45 60 50 L60 70 Q65 70 65 75 L65 85 Q55 95 55 100 L55 150 Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>

        {/* Name reveal card */}
        {(phase === 'revealing' || phase === 'revealed') && selectedName && (
          <div className={`reveal-card ${phase}`}>
            <div className="reveal-card-inner">
              <span className="reveal-prefix">The tribute is...</span>
              <span className="reveal-name">{selectedName}</span>
              <div className="reveal-flourish"></div>
            </div>
          </div>
        )}

        {/* Particles */}
        <div className={`particles ${phase}`}>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                '--x': `${Math.random() * 100}%`,
                '--delay': `${Math.random() * 2}s`,
                '--duration': `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="ceremony-controls">
        <button
          className={`draw-btn ${phase !== 'ready' ? 'drawing' : ''}`}
          onClick={handleDraw}
          disabled={phase !== 'ready'}
        >
          {phase === 'ready' && (
            <>
              <span className="draw-btn-text">Draw a Name</span>
              <span className="draw-btn-icon">🎴</span>
            </>
          )}
          {phase !== 'ready' && (
            <span className="draw-btn-text">Drawing...</span>
          )}
        </button>
      </div>

      <div className="remaining-count">
        <span className="remaining-label">Names remaining in bowl:</span>
        <span className="remaining-number">{remainingNames.length}</span>
      </div>
    </div>
  )
}

export default ReapingCeremony

