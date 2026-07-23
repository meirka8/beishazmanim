import { useEffect, useState } from "react";

export type Orientation = "portrait" | "landscape";

function readOrientation(): Orientation {
  return window.matchMedia("(orientation: portrait)").matches ? "portrait" : "landscape";
}

export function useOrientation(): Orientation {
  const [orientation, setOrientation] = useState(readOrientation);

  useEffect(() => {
    const mql = window.matchMedia("(orientation: portrait)");
    const onChange = () => setOrientation(mql.matches ? "portrait" : "landscape");
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return orientation;
}
