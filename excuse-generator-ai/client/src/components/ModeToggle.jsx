import React from 'react';

const MODES = [
  { id: 'Normal', icon: '😐', label: 'Normal' },
  { id: 'Overdramatic', icon: '🎭', label: 'Overdramatic' },
  { id: 'Professional', icon: '💼', label: 'Professional' },
  { id: 'Funny', icon: '😄', label: 'Funny' },
  { id: 'Savage', icon: '😈', label: 'Savage' },
];

const ModeToggle = ({ activeMode, onModeSelect }) => {
  return (
    <div className="mode-toggle-container">
      <label className="input-label">Choose your tone:</label>
      <div className="mode-buttons">
        {MODES.map((mode) => (
          <button
            key={mode.id}
            className={`mode-btn ${activeMode === mode.id ? 'active' : ''}`}
            onClick={() => onModeSelect(mode.id)}
            type="button"
          >
            <span className="mode-icon">{mode.icon}</span>
            <span className="mode-label">{mode.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModeToggle;
