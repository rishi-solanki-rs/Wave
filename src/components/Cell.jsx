import React from 'react';
import './Grid.css';

const Cell = ({ color }) => {
  return (
    <div
      className="cell"
      style={{ backgroundColor: color }}
    />
  );
};

// Use React.memo to prevent unnecessary re-renders of individual cells
export default React.memo(Cell);