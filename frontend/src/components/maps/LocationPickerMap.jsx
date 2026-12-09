import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { DEFAULT_MAP_CENTER } from '../../utils/constants';

function createPinIcon(color = '#2563eb') {
  return L.divIcon({
    className: 'findit-map-pin',
    html: `<div style="width:28px;height:28px;border-radius:9999px 9999px 9999px 0;background:${color};transform:rotate(-45deg);border:3px solid #ffffff;box-shadow:0 4px 10px rgba(15,29,58,0.35);"></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
  });
}

export default function LocationPickerMap({
  latitude,
  longitude,
  onSelectLocation,
  accentColor = '#2563eb',
  heightClass = 'h-64',
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const initialCenter =
      latitude !== null && latitude !== undefined && longitude !== null && longitude !== undefined
        ? [latitude, longitude]
        : DEFAULT_MAP_CENTER;
    const initialZoom = latitude !== null && latitude !== undefined ? 15 : 5;

    const map = L.map(containerRef.current, {
      center: initialCenter,
      zoom: initialZoom,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    map.on('click', (event) => {
      const { lat, lng } = event.latlng;
      onSelectLocation?.(Number(lat.toFixed(6)), Number(lng.toFixed(6)));
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [latitude, longitude, onSelectLocation]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (latitude !== null && latitude !== undefined && longitude !== null && longitude !== undefined) {
      const pos = [latitude, longitude];
      if (!markerRef.current) {
        markerRef.current = L.marker(pos, { icon: createPinIcon(accentColor) }).addTo(map);
      } else {
        markerRef.current.setLatLng(pos);
      }
      map.setView(pos, Math.max(map.getZoom(), 14), { animate: true });
    } else if (markerRef.current) {
      markerRef.current.remove();
      markerRef.current = null;
    }
  }, [latitude, longitude, accentColor]);

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-inner">
      <div ref={containerRef} className={`w-full ${heightClass}`} />
      <div className="px-3 py-2 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>Click anywhere on the OpenStreetMap canvas to drop a location pin.</span>
        {latitude !== null && longitude !== null && (
          <span className="font-mono font-medium text-navy-800">
            {latitude}, {longitude}
          </span>
        )}
      </div>
    </div>
  );
}
