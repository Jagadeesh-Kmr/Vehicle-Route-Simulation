// pages/index.js

import { useState } from "react";
import Head from "next/head";
import dynamic from "next/dynamic";
import Controls from "../components/Controls";
import routeData from "../data/routeData";

// Dynamically import Leaflet Map to avoid SSR issues in Next.js
const MapView = dynamic(() => import("../components/MapView"), { ssr: false });

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const [resetKey, setResetKey] = useState(0); // Forces remount on reset

  const handlePlayToggle = () => setIsPlaying((prev) => !prev);

  const handleReset = () => {
    setIsPlaying(false);
    setResetKey((prev) => prev + 1); // Triggers Map re-render
  };

  const handleSpeedChange = (newSpeed) => setSpeed(newSpeed);

  return (
    <>
      <Head>
        <title>Vehicle Tracker Simulation</title>
        <meta name="description" content="Simulated vehicle moving on map using Next.js and Leaflet" />
      </Head>

      <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl md:text-4xl font-semibold mb-6 text-blue-400">
          🚗 Vehicle Route Simulation
        </h1>

        {/* Map Section */}
        <div className="w-full max-w-4xl" key={resetKey}>
          <MapView isPlaying={isPlaying} speed={speed} />
        </div>

        {/* Controls */}
        <div className="w-full max-w-4xl">
          <Controls
            onPlayToggle={handlePlayToggle}
            onReset={handleReset}
            onSpeedChange={handleSpeedChange}
            isPlaying={isPlaying}
          />
        </div>

        {/* Info */}
        <div className="mt-6 text-gray-400 text-sm">
          Showing route with <span className="text-blue-400 font-semibold">{routeData.length}</span> points.
        </div>
      </main>
    </>
  );
}
