// src/components/maps/MapComponent.jsx
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

// ✅ Load your key from the .env file
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const containerStyle = {
  width: "100%",
  height: "400px",
  borderRadius: "12px",
};

const defaultCenter = {
  lat: 20.5937, // India center
  lng: 78.9629,
};

const MapComponent = ({ farms = [] }) => {
  // Pick the first farm location as center if available
  const center =
    farms.length > 0
      ? {
          lat: farms[0]?.location?.lat || defaultCenter.lat,
          lng: farms[0]?.location?.lng || defaultCenter.lng,
        }
      : defaultCenter;

  return (
    <LoadScript googleMapsApiKey={AIzaSyD1RI6Meqf3X4WhBkTaBs9xI_nNz0rc4rc}>
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={5}>
        {farms.map(
          (farm, index) =>
            farm.location?.lat &&
            farm.location?.lng && (
              <Marker
                key={index}
                position={{
                  lat: farm.location.lat,
                  lng: farm.location.lng,
                }}
                title={farm.name || `Farm ${index + 1}`}
              />
            )
        )}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapComponent;
