import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { DEFAULT_MAP_CENTER } from '../../utils/constants';

function createMarkerIcon(reportType) {
  const color = reportType === 'found' ? '#059669' : '#2563eb';
  return L.divIcon({
    className: 'findit-item-pin',
    html: `<div style="width:18px;height:18px;border-radius:9999px;background:${color};border:3px solid #ffffff;box-shadow:0 2px 8px rgba(15,29,58,0.4);"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

export default function ItemsMapView({ items = [], heightClass = 'h-80' }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerGroupRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      center: DEFAULT_MAP_CENTER,
      zoom: 5,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const mappable = items.filter(
      (item) => typeof item.latitude === 'number' && typeof item.longitude === 'number'
    );

    if (mappable.length === 0) return;

    const bounds = [];
    mappable.forEach((item) => {
      const marker = L.marker([item.latitude, item.longitude], {
        icon: createMarkerIcon(item.reportType),
      });
      marker.bindPopup(
        `<div style="min-width:160px">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:${
            item.reportType === 'found' ? '#059669' : '#2563eb'
          }">${item.reportType}</div>
          <div style="font-weight:600;color:#0f1d3a;margin-top:2px">${item.title}</div>
          <div style="font-size:12px;color:#475569;margin-top:2px">${item.locationName || ''}</div>
        </div>`
      );
      marker.addTo(group);
      bounds.push([item.latitude, item.longitude]);
    });

    if (bounds.length === 1) {
      map.setView(bounds[0], 15);
    } else {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
    }
  }, [items]);

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
      <div ref={containerRef} className={`w-full ${heightClass}`} />
    </div>
  );
}
