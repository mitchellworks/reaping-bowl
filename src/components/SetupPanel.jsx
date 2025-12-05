import { useState } from 'react'
import './SetupPanel.css'

function SetupPanel({ 
  names, 
  setNames, 
  groups, 
  setGroups, 
  picksPerGroup, 
  setPicksPerGroup,
  onStartCeremony 
}) {
  const [namesInput, setNamesInput] = useState('')

  const handleNamesChange = (e) => {
    const value = e.target.value
    setNamesInput(value)
    // Parse names (one per line or comma-separated)
    const parsed = value
      .split(/[\n,]/)
      .map(n => n.trim())
      .filter(n => n.length > 0)
    setNames(parsed)
  }

  const handleNumGroupsChange = (e) => {
    const num = Math.max(1, Math.min(12, parseInt(e.target.value) || 1))
    const newGroups = []
    for (let i = 0; i < num; i++) {
      if (groups[i]) {
        newGroups.push(groups[i])
      } else {
        newGroups.push({ id: i + 1, name: `District ${i + 1}`, picks: [] })
      }
    }
    setGroups(newGroups)
  }

  const handleGroupNameChange = (index, newName) => {
    setGroups(prev => {
      const updated = [...prev]
      updated[index] = { ...updated[index], name: newName }
      return updated
    })
  }

  const totalPicks = groups.length * picksPerGroup
  const canStart = names.length > 0 && totalPicks <= names.length

  return (
    <div className="setup-panel">
      <div className="setup-grid">
        {/* Names Input Section */}
        <section className="setup-section names-section">
          <div className="section-header">
            <h2>Tributes</h2>
            <span className="count-badge">{names.length} names</span>
          </div>
          <div className="input-group">
            <label htmlFor="names-input">Enter all names (one per line or comma-separated)</label>
            <textarea
              id="names-input"
              className="names-textarea"
              value={namesInput}
              onChange={handleNamesChange}
              placeholder="Katniss Everdeen&#10;Peeta Mellark&#10;Finnick Odair&#10;Johanna Mason&#10;..."
              rows={10}
            />
          </div>
          {names.length > 0 && (
            <div className="names-preview">
              <p className="preview-label">Preview:</p>
              <div className="names-chips">
                {names.slice(0, 15).map((name, i) => (
                  <span key={i} className="name-chip" style={{ animationDelay: `${i * 0.05}s` }}>
                    {name}
                  </span>
                ))}
                {names.length > 15 && (
                  <span className="name-chip more">+{names.length - 15} more</span>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Configuration Section */}
        <section className="setup-section config-section">
          <div className="section-header">
            <h2>Districts</h2>
          </div>
          
          <div className="config-row">
            <div className="input-group">
              <label htmlFor="num-groups">Number of Districts</label>
              <input
                id="num-groups"
                type="number"
                min="1"
                max="12"
                value={groups.length}
                onChange={handleNumGroupsChange}
                className="number-input"
              />
            </div>
            
            <div className="input-group">
              <label htmlFor="picks-per">Tributes per District</label>
              <input
                id="picks-per"
                type="number"
                min="1"
                max="20"
                value={picksPerGroup}
                onChange={(e) => setPicksPerGroup(Math.max(1, parseInt(e.target.value) || 1))}
                className="number-input"
              />
            </div>
          </div>

          <div className="groups-config">
            <p className="config-label">Name your Districts:</p>
            <div className="groups-list">
              {groups.map((group, index) => (
                <div key={group.id} className="group-input-row" style={{ animationDelay: `${index * 0.05}s` }}>
                  <span className="group-number">{index + 1}</span>
                  <input
                    type="text"
                    value={group.name}
                    onChange={(e) => handleGroupNameChange(index, e.target.value)}
                    className="group-name-input"
                    placeholder={`District ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="summary-box">
            <div className="summary-item">
              <span className="summary-label">Total tributes needed:</span>
              <span className="summary-value">{totalPicks}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Available names:</span>
              <span className={`summary-value ${names.length < totalPicks ? 'insufficient' : ''}`}>
                {names.length}
              </span>
            </div>
          </div>
        </section>
      </div>

      <div className="start-ceremony-wrapper">
        <button 
          className="start-ceremony-btn"
          onClick={onStartCeremony}
          disabled={!canStart}
        >
          <span className="btn-text">Begin the Reaping</span>
          <span className="btn-icon">⚔</span>
        </button>
        {!canStart && names.length > 0 && (
          <p className="warning-text">
            Need {totalPicks - names.length} more names to proceed
          </p>
        )}
      </div>
    </div>
  )
}

export default SetupPanel

