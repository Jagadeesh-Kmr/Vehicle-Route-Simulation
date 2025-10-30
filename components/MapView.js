// import routeData from "@/data/routeData";

"use client";
import { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import routeData from "@/data/routeData";

// Custom car icon
const carIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854894.png",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -15],
  className: "car-marker",
});

// Keep map centered on moving vehicle
function MapUpdater({ position }) {
  const map = useMap();
  useEffect(() => {
    map.panTo(position, { animate: true });
  }, [position, map]);
  return null;
}

export default function MapView() {
  const [position, setPosition] = useState(routeData[0]);
  const indexRef = useRef(0);
  const progressRef = useRef(0);
  const animationFrame = useRef(null);

  useEffect(() => {
    const speed = 0.01; // Controls animation speed — smaller = slower

    const animate = () => {
      const i = indexRef.current;
      const next = (i + 1) % routeData.length;

      // Interpolate between current and next point
      const lat1 = routeData[i].lat;
      const lng1 = routeData[i].lng;
      const lat2 = routeData[next].lat;
      const lng2 = routeData[next].lng;

      progressRef.current += speed;

      if (progressRef.current >= 1) {
        progressRef.current = 0;
        indexRef.current = next;
      }

      const lat = lat1 + (lat2 - lat1) * progressRef.current;
      const lng = lng1 + (lng2 - lng1) * progressRef.current;

      setPosition({ lat, lng });
      animationFrame.current = requestAnimationFrame(animate);
    };

    animationFrame.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame.current);
  }, []);

  return (
    <div className="w-full h-[500px] rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.3)] overflow-hidden border border-gray-700/50 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 hover:shadow-[0_8px_40px_rgb(37,99,235,0.3)] transition-all duration-500">
      <MapContainer
        center={routeData[0]}
        zoom={14}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Route Path */}
        <Polyline positions={routeData} color="#3b82f6" weight={5} opacity={0.75} />

        {/* Smooth Animated Car Marker */}
        <Marker position={position} icon={carIcon}>
          <Popup>
            <div className="text-sm font-medium text-gray-800">
              <strong className="text-indigo-600">🚗 Vehicle</strong>
              <br />
              Lat: <span className="text-gray-600">{position.lat.toFixed(4)}</span>
              <br />
              Lng: <span className="text-gray-600">{position.lng.toFixed(4)}</span>
            </div>
          </Popup>
        </Marker>

        <MapUpdater position={position} />
      </MapContainer>
    </div>
  );
}
