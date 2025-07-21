import React, { useEffect, useState } from "react";
import { Wrapper } from "@googlemaps/react-wrapper";
import Loader from "./Loader";
import GoogleMap from "./GoogleMap";
import Marker from "./Marker";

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

const svgIcon = `
  <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.41778 6.722C1.99608 6.558 1.78523 6.47601 1.72367 6.35786C1.6703 6.25543 1.67023 6.13342 1.72348 6.03093C1.78489 5.91271 1.99565 5.83046 2.41716 5.66597L14.3793 0.997814C14.7598 0.849325 14.9501 0.775081 15.0716 0.815693C15.1772 0.850963 15.2601 0.933816 15.2953 1.03939C15.3359 1.16096 15.2617 1.35121 15.1132 1.73172L10.4451 13.6939C10.2806 14.1154 10.1983 14.3261 10.0801 14.3876C9.97761 14.4408 9.8556 14.4407 9.75317 14.3874C9.63502 14.3258 9.55302 14.115 9.38903 13.6932L7.52745 8.90633C7.49416 8.82073 7.47752 8.77793 7.45181 8.74189C7.42902 8.70994 7.40109 8.68201 7.36914 8.65922C7.3331 8.63351 7.2903 8.61687 7.2047 8.58358L2.41778 6.722Z" fill="#F08365" stroke="#FF3700" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

`;

const iconUrl = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
  svgIcon
)}`;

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
                <Marker key={index} position={marker} icon={{ src: iconUrl }} />
              ))
            ) : (
              <Marker position={location as LatLng} icon={{ src: iconUrl }} />
            )}
          </GoogleMap>
        </Wrapper>
      </div>
    </div>
  );
};

export default Map;
