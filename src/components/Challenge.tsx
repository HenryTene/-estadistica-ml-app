import React, { useState } from 'react';

interface ChallengeProps {
  title: string;
  description: string;
  onComplete: (success: boolean) => void;
  children: React.ReactNode;
  points?: number;
}

export default function Challenge({ title, description, onComplete, children, points = 50 }: ChallengeProps) {
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleComplete = (success: boolean) => {
    setCompleted(true);
    setShowFeedback(true);
    onComplete(success);
  };

  return (
    <div className="card border-2 border-primary-200 bg-primary-50">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-primary-800 mb-1">{title}</h3>
          <p className="text-gray-700">{description}</p>
        </div>
        {points > 0 && (
          <div className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            +{points} pts
          </div>
        )}
      </div>
      
      <div className="mb-4">
        {React.cloneElement(children as React.ReactElement, { onComplete: handleComplete })}
      </div>

      {showFeedback && (
        <div className={`p-4 rounded-lg ${
          completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
        }`}>
          {completed ? (
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎉</span>
              <div>
                <p className="font-semibold">¡Reto completado!</p>
                <p className="text-sm">Has ganado {points} puntos.</p>
              </div>
            </div>
          ) : (
            <p>Intenta de nuevo. Revisa los conceptos si necesitas ayuda.</p>
          )}
        </div>
      )}
    </div>
  );
}


