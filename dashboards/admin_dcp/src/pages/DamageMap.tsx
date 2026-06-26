import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const DamageMap: React.FC = () => {
  return (
    <div style={{ height: '100%', width: '100%' }}>
      <h2>Rapid Damage Assessment Map</h2>
      <div style={{ height: '500px', width: '100%', border: '1px solid #d9d9d9' }}>
        <MapContainer center={[-19.8, 32.8]} zoom={8} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          <Marker position={[-19.8, 32.8]}>
            <Popup>
              <b>Chimanimani</b><br />Severe flooding reported. Bridge collapsed.
            </Popup>
          </Marker>
          <Marker position={[-20.2, 32.6]}>
            <Popup>
              <b>Chipinge</b><br />Moderate crop damage due to high winds.
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default DamageMap;
