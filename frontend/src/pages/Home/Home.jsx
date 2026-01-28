import { useState } from "react";
import EarthScene from "../../widgets/EarthScene/EarthScene";
import WorldMap from "../../features/world-map/WorldMap";

export default function Home() {
  const [stage, setStage] = useState("space");
  // space | zoom | map

  return (
    <>
      {stage !== "map" && <EarthScene setStage={setStage} />}
      {stage === "map" && <WorldMap />}
    </>
  );
}
