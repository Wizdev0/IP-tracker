import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";
import "./Map.css";
import locationPin from "../assets/icon-location.svg";
import L from "leaflet";

const customIcon = L.icon({
  iconUrl: locationPin,
  iconSize: [25, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
});

const CARTO_KEY = import.meta.env.VITE_CARTO_API_KEY;

function ChangeMapView({ position }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(position, 13, {
      duration: 1.5,
    });
  }, [position, map]);

  return null;
}

export function Map({ ipData }) {
  const position = [ipData.location.lat, ipData.location.lng];

  return (
    <MapContainer
      center={position}
      zoom={13}
      scrollWheelZoom={false}
      touchZoom={false}
      dragging={true}
      tap={false}
      className="map"
    >
      <ChangeMapView position={position} />

      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url={`https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${CARTO_KEY}`}
      />

      <Marker position={position} icon={customIcon}>
        <Popup>
          <div className="location-popup">
            <h3>
              {ipData.location.city}, {ipData.location.region}
            </h3>

            <p>{ipData.location.country}</p>

            <div className="popup-divider"></div>

            <p>
              <strong>IP Address:</strong> {ipData.ip}
            </p>
            <p>
              <strong>ISP:</strong> {ipData.isp}
            </p>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
