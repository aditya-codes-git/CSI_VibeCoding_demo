import React from 'react';
import { Copy, RefreshCw } from 'lucide-react';

const OutputCard = ({ excuse, tone, onCopy, onRegenerate }) => {
  if (!excuse) return null;

  return (
    <div className="output-card glass-panel fade-in-up">
      <div className="output-header">
        <span className="output-badge">{tone} Mode</span>
        <span className="output-badge uniqueness">Avoiding past ideas</span>
      </div>
      
      <p className="output-text">"{excuse}"</p>
      
      <div className="output-actions">
        <button className="btn-icon" onClick={onCopy} title="Copy to clipboard">
          <Copy size={18} /> Copy
        </button>
        <button className="btn-icon" onClick={onRegenerate} title="Generate another">
          <RefreshCw size={18} /> Regenerate
        </button>
      </div>
    </div>
  );
};

export default OutputCard;
