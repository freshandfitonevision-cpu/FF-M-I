import React from 'react';

export const FloatingBackgroundShapes: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute top-10 left-10 w-64 h-64 bg-pink-200/30 rounded-full blur-3xl floating-shape-1"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl floating-shape-2"></div>
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-rose-100/30 rounded-full blur-2xl glow-orb"></div>
      <div className="absolute inset-0 bg-pattern-animated"></div>
    </div>
  );
};
