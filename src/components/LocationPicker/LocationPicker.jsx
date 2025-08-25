import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './LocationPicker.css';

// Fix para los iconos de Leaflet en React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Componente para manejar los clicks en el mapa
function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click: (e) => {
      onLocationSelect(e.latlng);
    },
  });
  return null;
}

export const LocationPicker = ({ onLocationSelect, onClose, initialLocation }) => {
  const [selectedLocation, setSelectedLocation] = useState(initialLocation || { lat: -34.6037, lng: -58.3816 }); // Buenos Aires por defecto
  const [address, setAddress] = useState('');

  const handleMapClick = (latlng) => {
    setSelectedLocation(latlng);
    // Aquí podrías hacer una llamada a una API de geocodificación inversa
    // para obtener la dirección basada en las coordenadas
    reverseGeocode(latlng);
  };

  const reverseGeocode = async (latlng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}&zoom=18&addressdetails=1`
      );
      const data = await response.json();
      if (data.display_name) {
        setAddress(data.display_name);
      }
    } catch (error) {
      console.error('Error al obtener la dirección:', error);
      setAddress(`Coordenadas: ${latlng.lat.toFixed(6)}, ${latlng.lng.toFixed(6)}`);
    }
  };

  const handleConfirm = () => {
    onLocationSelect({
      lat: selectedLocation.lat,
      lng: selectedLocation.lng,
      address: address
    });
    onClose();
  };

  return (
    <div className="location-picker-modal">
      <div className="location-picker-container">
        {/* Header */}
        <div className="location-picker-header">
          <h2 className="text-xl font-semibold text-gray-800">Seleccionar Ubicación</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Instructions */}
        <div className="location-picker-instructions">
          <p className="text-sm text-blue-800">
            Haz clic en el mapa para seleccionar tu ubicación. Esto es especialmente útil para ubicaciones rurales sin dirección específica.
          </p>
        </div>

        {/* Map Container */}
        <div className="location-picker-map">
          <MapContainer
            center={[selectedLocation.lat, selectedLocation.lng]}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <MapClickHandler onLocationSelect={handleMapClick} />
            {selectedLocation && (
              <Marker position={[selectedLocation.lat, selectedLocation.lng]} />
            )}
          </MapContainer>
        </div>

        {/* Location Info */}
        <div className="location-picker-info">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ubicación Seleccionada:
            </label>
            <div className="bg-white p-3 rounded border">
              <p className="text-sm text-gray-600 mb-1">
                <strong>Coordenadas:</strong> {selectedLocation.lat.toFixed(6)}, {selectedLocation.lng.toFixed(6)}
              </p>
              {address && (
                <p className="text-sm text-gray-600">
                  <strong>Dirección:</strong> {address}
                </p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="location-picker-buttons">
            <button
              onClick={handleConfirm}
              className="location-picker-button location-picker-button-primary"
            >
              Confirmar Ubicación
            </button>
            <button
              onClick={onClose}
              className="location-picker-button location-picker-button-secondary"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
