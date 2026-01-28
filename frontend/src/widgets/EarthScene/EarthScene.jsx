import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import Earth from "./Earth";
import Space from "./Space";

export default function EarthScene({ setStage }) {
  return (
    <Canvas style={{ width: "100vw", height: "100vh" }} dpr={[1, 1.5]}>
      <PerspectiveCamera makeDefault position={[0, 0, 6]} />
      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} intensity={2} />

      <Space />
      <Earth setStage={setStage} />
    </Canvas>
  );
}
