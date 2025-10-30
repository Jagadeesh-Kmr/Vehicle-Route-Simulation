// components/Controls.js

import { useState } from "react";

export default function Controls({ onPlayToggle, onReset, onSpeedChange, isPlaying }) {
  const [speed, setSpeed] = useState(1000);

  const handleSpeedChange = (e) => {
    const newSpeed = Number(e.target.value);
    setSpeed(newSpeed);
    onSpeedChange(newSpeed);
  };

  return (
    <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4 bg-gray-900/60 p-4 rounded-xl border border-gray-700 shadow-md">
      <div className="flex items-center gap-3">
        <button
          onClick={onPlayToggle}
          className={`px-5 py-2 rounded-lg font-medium text-white ${
            isPlaying ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isPlaying ? "Pause" : "Start"}
        </button>

        <button
          onClick={onReset}
          className="px-5 py-2 bg-gray-700 hover:bg-gray-800 text-white rounded-lg font-medium"
        >
          Reset
        </button>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-gray-300 text-sm font-medium">Speed:</label>
        <select
          value={speed}
          onChange={handleSpeedChange}
          className="bg-gray-800 text-white px-3 py-2 rounded-md border border-gray-700 text-sm"
        >
          <option value={1500}>Slow</option>
          <option value={1000}>Normal</option>
          <option value={500}>Fast</option>
        </select>
      </div>
    </div>
  );
}
