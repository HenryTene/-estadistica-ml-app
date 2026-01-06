import React, { useState } from 'react';

interface ConceptBoxProps {
  title: string;
  children: React.ReactNode;
  type?: 'info' | 'warning' | 'tip' | 'important';
}

export default function ConceptBox({ title, children, type = 'info' }: ConceptBoxProps) {
  const [isOpen, setIsOpen] = useState(false);

  const colors = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    tip: 'bg-green-50 border-green-200 text-green-800',
    important: 'bg-red-50 border-red-200 text-red-800',
  };

  return (
    <div className={`border-l-4 rounded p-4 mb-4 ${colors[type]}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left font-semibold flex items-center justify-between"
      >
        <span>{title}</span>
        <span className="text-lg">{isOpen ? '▼' : '▶'}</span>
      </button>
      {isOpen && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}


