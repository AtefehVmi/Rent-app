import { useState, useEffect } from "react";

interface MarkerProps {
  position: {
    lat: number;
    lng: number;
    title?: string;
  };
  icon: {
    src: string;
  };
  map?: google.maps.Map | null;
}

const Marker = ({ position, icon, map }: MarkerProps): null => {
  const [marker, setMarker] = useState<google.maps.Marker | null>(null);

  useEffect(() => {
    if (!map) return;

    if (!marker) {
      setMarker(
        new google.maps.Marker({
          map,
          title: position.title || "",
          position: { lat: position.lat, lng: position.lng },
          icon: {
            url: icon.src,
            scaledSize: new google.maps.Size(25, 25),
          },
        })
      );
    } else {
      marker.setOptions({
        map,
        position: { lat: position.lat, lng: position.lng },
        icon: {
          url: icon.src,
          scaledSize: new google.maps.Size(25, 25),
        },
      });
    }

    return () => {
      if (marker) {
        marker.setMap(null);
      }
    };
  }, [marker, position, map]);

  return null;
};

export default Marker;
