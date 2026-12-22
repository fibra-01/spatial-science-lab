import CellViewer from "@/components/labs/biology/CellViewer";
"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";

function Atom({
  position,
  color,
  label,
  size,
}: {
  position: [number, number, number];
  color: string;
  label: string;
  size: number;
}) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>

      <Html distanceFactor={8} position={[0, size + 0.18, 0]}>
        <div className="rounded bg-slate-900 px-2 py-1 text-xs text-white">
          {label}
        </div>
      </Html>
    </group>
  );
}

function Bond({
  start,
  end,
}: {
  start: [number, number, number];
  end: [number, number, number];
}) {
  const midpoint = new THREE.Vector3(...start)
    .add(new THREE.Vector3(...end))
    .multiplyScalar(0.5);

  const direction = new THREE.Vector3(...end)
    .sub(new THREE.Vector3(...start));

  const length = direction.length();

  const quaternion = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.clone().normalize()
  );

  return (
    <mesh position={midpoint} quaternion={quaternion}>
      <cylinderGeometry args={[0.045, 0.045, length, 16]} />
      <meshStandardMaterial color="#cbd5e1" />
    </mesh>
  );
}

export default function MoleculeViewer() {
  const oxygen: [number, number, number] = [0, 0, 0];
  const hydrogen1: [number, number, number] = [-0.85, 0.65, 0];
  const hydrogen2: [number, number, number] = [0.85, 0.65, 0];

  return (
    <div className="h-[380px] w-full overflow-hidden rounded-2xl bg-slate-950">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 4, 5]} intensity={2} />

        <Bond start={oxygen} end={hydrogen1} />
        <Bond start={oxygen} end={hydrogen2} />

        <Atom position={oxygen} color="#ef4444" label="Oxygen (O)" size={0.48} />

        <Atom
          position={hydrogen1}
          color="#e2e8f0"
          label="Hydrogen (H)"
          size={0.28}
        />

        <Atom
          position={hydrogen2}
          color="#e2e8f0"
          label="Hydrogen (H)"
          size={0.28}
        />

        <OrbitControls enableZoom enablePan />
      </Canvas>
    </div>
  );
}
