import React, { useState } from "react";

function RunningExercise({ name, onBack }) {
  const [time, setTime] = useState(0);
  const [laps, setLaps] = useState([]);

  const recordLap = () => {
    setLaps([...laps, time]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{name}</h2>

      <p>Time: {time}</p>

      <button onClick={() => setTime(time + 1)}>Increase Time</button>
      <button onClick={recordLap}>Record Lap</button>
      <button onClick={onBack}>Back</button>

      <h3>Laps</h3>
      <ul>
        {laps.map((lap, index) => (
          <li key={index}>{lap}</li>
        ))}
      </ul>
    </div>
  );
}

export default RunningExercise;