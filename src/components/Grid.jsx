import React, { useState, useEffect, useMemo } from 'react';
import Cell from './Cell';
import './Grid.css';

// WAVE_WIDTH is now the length of the TAIL.
// A width of 3 means the wave is 4 cells long (1 head + 3 tail cells).
const WAVE_WIDTH = 5; 
const COLOR_CHANGE_INTERVAL = 3000;

const Grid = ({ rows, cols, speed }) => {
  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hue, setHue] = useState(120);

  // This useEffect for animation remains the same
  useEffect(() => {
    const animationInterval = setInterval(() => {
      setPosition(prevPosition => {
        const nextPosition = prevPosition + direction;
        if (nextPosition >= cols - 1) {
          setDirection(-1);
          return cols - 1;
        }
        if (nextPosition <= 0) {
          setDirection(1);
          return 0;
        }
        return nextPosition;
      });
    }, 100 - speed);

    return () => clearInterval(animationInterval);
  }, [cols, direction, speed]);

  // This useEffect for color change remains the same
  useEffect(() => {
    const colorInterval = setInterval(() => {
      setHue(prevHue => (prevHue + 45) % 360);
    }, COLOR_CHANGE_INTERVAL);

    return () => clearInterval(colorInterval);
  }, []);

  // **THE MAIN CHANGE IS HERE**
  const cells = useMemo(() => {
    const gridCells = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let intensity = 0;
        
        // Calculate the distance of the current cell 'c' from the wave's head 'position'.
        // This is positive if the cell is part of the tail.
        const distanceFromHead = direction === 1 
          ? position - c  // Moving right, tail is to the left
          : c - position; // Moving left, tail is to the right

        // Check if the cell is part of the wave (head or tail)
        if (distanceFromHead >= 0 && distanceFromHead <= WAVE_WIDTH) {
          // This new calculation creates the 100%, 75%, 50%, 25% gradient
          // The head (distance 0) is 100%. The tail fades behind it.
          intensity = 1 - (distanceFromHead / (WAVE_WIDTH + 1));
        }

        const color = `hsl(${hue}, 100%, ${50 * intensity}%)`;
        gridCells.push(<Cell key={`${r}-${c}`} color={color} />);
      }
    }
    return gridCells;
  }, [rows, cols, position, hue, direction]); // Added 'direction' to the dependency array

  return (
    <div
      className="grid-container"
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
      }}
    >
      {cells}
    </div>
  );
};

export default Grid;