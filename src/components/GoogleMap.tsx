import React, { useEffect, useState, useRef, ReactNode } from "react";
import { createCustomEqual } from "fast-equals";

// --- Props Type ---
type GoogleMapProps = {
  onClick?: (e: google.maps.MapMouseEvent) => void;
  onIdle?: (map: google.maps.Map) => void;
  onDrag?: (e: google.maps.MapMouseEvent) => void;
  children?: ReactNode;
  style?: React.CSSProperties;
} & google.maps.MapOptions;

// --- Component ---
const GoogleMap = ({
  onClick,
  onIdle,
  onDrag,
  children,
  style,
  ...options
}: GoogleMapProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);

  useEffect(() => {
    if (ref.current && !map) {
      setMap(new window.google.maps.Map(ref.current, {}));
    }
  }, [ref, map]);

  useDeepCompareEffectForMaps(() => {
    if (map) {
      map.setOptions(options);
    }
  }, [map, options]);

  useEffect(() => {
    if (map) {
      ["click", "idle"].forEach((eventName) =>
        google.maps.event.clearListeners(map, eventName)
      );
      if (onClick) {
        map.addListener("click", onClick);
      }
      if (onDrag) {
        map.addListener("dragend", onDrag);
      }
      if (onIdle) {
        map.addListener("idle", () => onIdle(map));
      }
    }
  }, [map, onClick, onIdle, onDrag]);

  return (
    <>
      <div ref={ref} style={style} />
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { map } as { map: google.maps.Map })
          : null
      )}
    </>
  );
};

const deepCompareEqualsForMaps = createCustomEqual({
  createInternalComparator: (deepEqual) => {
    return (a, b, state) => {
      if (a instanceof google.maps.LatLng || b instanceof google.maps.LatLng) {
        return new google.maps.LatLng(a).equals(new google.maps.LatLng(b));
      }
      return deepEqual(a, b, state);
    };
  },
});

// --- Memoization ---
function useDeepCompareMemoize<T>(value: T): T {
  const myRef = useRef<any>(null);

  if (!deepCompareEqualsForMaps(value, myRef.current)) {
    myRef.current = value;
  }

  return myRef.current as T;
}

// --- Hook ---
function useDeepCompareEffectForMaps(
  callback: () => void,
  dependencies: any[]
): void {
  useEffect(callback, dependencies.map(useDeepCompareMemoize));
}

export default GoogleMap;
