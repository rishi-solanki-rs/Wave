import React, { useState } from 'react';
import Grid from './components/Grid';
import './App.css';

function App() {
  const [rows, setRows] = useState(15);
  const [cols, setCols] = useState(20);
  const [speed, setSpeed] = useState(50); // A value from 0 to 90

  return (
    <div className="app-container">
      <h1 className="title">BOUNCING WAVE MATRIX</h1>

      <div className="controls">
        <div className="control-group">
          <label htmlFor="rows">Rows: <span>{rows}</span></label>
          <input
            id="rows"
            type="range"
            min="5"
            max="30"
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
          />
        </div>
        <div className="control-group">
          <label htmlFor="cols">Columns: <span>{cols}</span></label>
          <input
            id="cols"
            type="range"
            min="10"
            max="50"
            value={cols}
            onChange={(e) => setCols(Number(e.target.value))}
          />
        </div>
        <div className="control-group">
          <label htmlFor="speed">Speed: <span>{speed}</span></label>
          <input
            id="speed"
            type="range"
            min="1"
            max="90"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>
      </div>

      <Grid rows={rows} cols={cols} speed={speed} />
    </div>
  );
}

export default App;