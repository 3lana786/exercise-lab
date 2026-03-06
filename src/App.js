import React, { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import RunningExercise from "./components/RunningExercise";
import "./App.css";

const exercises = [
  { name: "Push Ups", type: "repetition" },
  { name: "Running", type: "running" },
  { name: "Plank", type: "duration" }
];

function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  if (!selectedExercise) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Exercise Tracker</h1>

        {exercises.map((exercise) => (
          <button
            key={exercise.name}
            onClick={() => setSelectedExercise(exercise)}
            style={{ display: "block", margin: "10px 0", padding: "10px" }}
          >
            {exercise.name}
          </button>
        ))}
      </div>
    );
  }

  if (selectedExercise.type === "repetition") {
    return (
      <RepetitionExercise
        name={selectedExercise.name}
        onBack={() => setSelectedExercise(null)}
      />
    );
  }

  if (selectedExercise.type === "duration") {
    return (
      <DurationExercise
        name={selectedExercise.name}
        onBack={() => setSelectedExercise(null)}
      />
    );
  }

  if (selectedExercise.type === "running") {
    return (
      <RunningExercise
        name={selectedExercise.name}
        onBack={() => setSelectedExercise(null)}
      />
    );
  }

  return null;
}

export default App;