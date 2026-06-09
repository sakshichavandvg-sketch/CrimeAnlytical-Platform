"use client";

import { useEffect, useRef, useMemo } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

if (typeof window !== "undefined") {
  (window as any).L = L;
  require("leaflet.heat");
}
import { type CrimeRecord, crimeTypeColors, crimeTypeLabels } from "@/data/crime-records";
import { karnatakaCenter } from "@/data/karnataka-districts";
import { cn, getRiskBadgeClass } from "@/lib/utils";

// Heatmap layer component using leaflet.heat
function HeatmapLayer({ points }: { points: [number, number, number][] }) {
  const map = useMap();

  useEffect(() => {
    if (!map || points.length === 0) return;

    const heat = L.heatLayer(points, {
      radius: 20,
      blur: 15,
      maxZoom: 12,
      gradient: {
        0.1: '#1e3a5f',
        0.3: '#3b82f6',
        0.5: '#f59e0b',
        0.7: '#f97316',
        0.9: '#ef4444',
        1.0: '#dc2626',
      },
    }).addTo(map);

    return () => {
      map.removeLayer(heat);
    };
  }, [map, points]);

  return null;
}

interface CrimeMapProps {
  records: CrimeRecord[];
  showHeatmap: boolean;
  showMarkers: boolean;
}

export default function CrimeMap({ records, showHeatmap, showMarkers }: CrimeMapProps) {
  const heatPoints = useMemo<[number, number, number][]>(() => {
    return records.map(r => [r.lat, r.lng, r.severity === 'critical' ? 1 : r.severity === 'high' ? 0.7 : r.severity === 'medium' ? 0.4 : 0.2]);
  }, [records]);

  // Limit markers to avoid performance issues
  const markerRecords = useMemo(() => {
    return records.slice(0, 500);
  }, [records]);

  return (
    <MapContainer
      center={karnatakaCenter}
      zoom={7}
      style={{ height: "100%", width: "100%" }}
      zoomControl={true}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />

      {showHeatmap && <HeatmapLayer points={heatPoints} />}

      {showMarkers && markerRecords.map(record => (
        <CircleMarker
          key={record.id}
          center={[record.lat, record.lng]}
          radius={record.severity === 'critical' ? 6 : record.severity === 'high' ? 5 : 4}
          pathOptions={{
            color: crimeTypeColors[record.type],
            fillColor: crimeTypeColors[record.type],
            fillOpacity: 0.7,
            weight: 1,
          }}
        >
          <Popup>
            <div className="min-w-[200px]">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: crimeTypeColors[record.type] }}
                />
                <span className="font-semibold text-xs">{crimeTypeLabels[record.type]}</span>
              </div>
              <p className="text-[11px] font-medium">{record.subType}</p>
              <p className="text-[10px] text-gray-400 mt-1">{record.description}</p>
              <div className="mt-2 grid grid-cols-2 gap-1 text-[10px]">
                <div><span className="text-gray-500">FIR:</span> {record.fir_number}</div>
                <div><span className="text-gray-500">Date:</span> {record.date}</div>
                <div><span className="text-gray-500">Station:</span> {record.policeStation}</div>
                <div><span className="text-gray-500">Status:</span> <span className="capitalize">{record.status}</span></div>
              </div>
              <div className="mt-2 flex items-center gap-1">
                <span className={cn("text-[9px] px-1.5 py-0.5 rounded border font-medium", getRiskBadgeClass(record.severity))}>
                  {record.severity.toUpperCase()}
                </span>
              </div>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
