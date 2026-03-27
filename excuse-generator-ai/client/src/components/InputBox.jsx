import React from 'react';

const InputBox = ({ value, onChange }) => {
  return (
    <div className="input-group">
      <label htmlFor="situation" className="input-label">What do you need an excuse for?</label>
      <textarea
        id="situation"
        className="glass-input"
        placeholder="e.g. I missed the meeting because..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
      />
    </div>
  );
};

export default InputBox;
