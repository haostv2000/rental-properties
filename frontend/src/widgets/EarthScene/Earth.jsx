import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import gsap from "gsap";

export default function Earth({ setStage }) {
  const groupRef = useRef();
  const { camera } = useThree();

  // загружаем модель
  const { scene } = useGLTF("/models/earth.glb");

  // вращение
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  // клик → зум
  const handleClick = () => {
    setStage("zoom");

    gsap.to(camera.position, {
      z: 1.5,
      duration: 2,
      ease: "power3.inOut",
      onComplete: () => setStage("map"),
    });
  };

  return (
    <group
      ref={groupRef}
      onClick={handleClick}
      scale={1.5} // ⚠️ подбирается
      position={[0, 0, 0]}
    >
      <primitive object={scene} />
    </group>
  );
}

// предзагрузка
useGLTF.preload("/models/earth.glb");
