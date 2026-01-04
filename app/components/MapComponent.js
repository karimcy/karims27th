'use client'

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default marker icon in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Custom green marker icon for paddle club
const greenIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

export default function MapComponent() {
  // Green Padel Club - Potamias Street 157, Germasogeia 4045, Limassol, Cyprus
  // Correct coordinates from Playtomic
  const position = [34.73663, 33.08334]
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${position[0]},${position[1]}`

  return (
    <div className="space-y-4">
      <div className="w-full h-64 sm:h-96 rounded-lg overflow-hidden shadow-md">
        <MapContainer
          center={position}
          zoom={15}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position} icon={greenIcon}>
            <Popup>
              <div className="text-center">
                <strong className="text-lg">Green Padel Club</strong>
                <br />
                <span className="text-sm">Potamias Street 157</span>
                <br />
                <span className="text-sm">Germasogeia, Limassol</span>
                <br />
                <span className="text-sm font-semibold">Cyprus</span>
                <br />
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline text-sm mt-2 inline-block"
                >
                  Open in Google Maps →
                </a>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      {/* Google Maps Link Button */}
      <div className="text-center">
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 py-3 bg-paddle-blue text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
        >
          <span className="mr-2">📍</span>
          Open in Google Maps
          <span className="ml-2">→</span>
        </a>
      </div>
    </div>
  )
}
