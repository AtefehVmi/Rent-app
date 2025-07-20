import React, { useEffect, useState } from "react";
import { Wrapper } from "@googlemaps/react-wrapper";
import mapIcon from "public/icons/mapIcon.svg";
import Loader from "./Loader";
import GoogleMap from "./GoogleMap";
import Marker from "./Marker";

// types.ts or inside Map.tsx
export interface LatLng {
  lat: number;
  lng: number;
  title?: string;
  id?: string | number;
}

type MapProps = {
  location: LatLng;
  setLocation: (loc: LatLng) => void;
  className?: string;
  hasMultileLocation?: boolean;
  mapCenterId?: string | number;
  setMapCenterId?: (id: string | number | undefined) => void;
};

const render = (status: string) => {
  return (
    <div className="flex justify-center items-center pt-20">
      <Loader />
    </div>
  );
};

const Map: React.FC<MapProps> = ({
  location,
  setLocation,
  className,
  hasMultileLocation = false,
  mapCenterId,
  setMapCenterId,
}) => {
  const [zoom, setZoom] = useState<number>(20);
  const [center, setCenter] = useState<LatLng | undefined>();

  useEffect(() => {
    if (center) return;

    if (Array.isArray(location)) {
      setCenter(location[0]);
    } else {
      setCenter(location);
    }
  }, [location]);

  useEffect(() => {
    if (mapCenterId && Array.isArray(location)) {
      const newCenter = location.find((obj) => obj.id === mapCenterId);
      if (newCenter) {
        setCenter(newCenter);
      }
    }
  }, [mapCenterId, location]);

  const resetCenter = () => {
    setCenter(undefined);
    setMapCenterId?.(undefined);
  };

  return (
    <div className="flex justify-center">
      <div className={`map flex justify-center ${className ?? ""}`}>
        <Wrapper apiKey={process.env.NEXT_PUBLIC_API_KEY!} render={render}>
          <GoogleMap
            center={center}
            zoom={zoom}
            onDrag={resetCenter}
            style={{ flexGrow: "1", height: "100%" }}
          >
            {hasMultileLocation && Array.isArray(location) ? (
              location.map((marker, index) => (
                <Marker key={index} position={marker} icon={mapIcon} />
              ))
            ) : (
              <Marker position={location as LatLng} icon={mapIcon} />
            )}
          </GoogleMap>
        </Wrapper>
      </div>
    </div>
  );
};

export default Map;
