import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getDataParticleCount } from "../perf/quality";
import type { QualityTier } from "../state/usePortfolioStore";

const BRASS_DARK = "#d99a4e";
const BRASS_LIGHT = "#9e6319";

/** Fine atmospheric flux lines and small brass particles giving subtle depth behind the diegetic containers. */
export function ItWorldPrimitives({
  tier,
  reducedMotion,
  isLight = false,
}: {
  tier: QualityTier;
  reducedMotion: boolean;
  isLight?: boolean;
}) {
  const pointsRef = useRef<THREE.Points | null>(null);
  const gridRef = useRef<THREE.GridHelper | null>(null);
  const count = Math.round(getDataParticleCount(tier) * 0.7);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const mats = Array.isArray(grid.material) ? grid.material : [grid.material];
    mats.forEach((mat) => {
      mat.transparent = true;
      mat.opacity = isLight ? 0.18 : 0.7;
      mat.depthWrite = false;
      mat.needsUpdate = true;
    });
  }, [isLight]);

  const { geometry, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speedArr = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = -2 + Math.random() * 10;
      positions[i * 3 + 2] = -2 - Math.random() * 10;
      speedArr[i] = 0.55 + Math.random() * 0.85;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return { geometry: geo, speeds: speedArr };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const dt = Math.min(delta, 0.05);
    for (let i = 0; i < count; i += 1) {
      const nextY = attr.getY(i) - (speeds[i] ?? 0.6) * dt * 0.45;
      attr.setY(i, nextY < -2 ? 8 : nextY);
    }
    attr.needsUpdate = true;
  });

  return (
    <group>
      <gridHelper
        ref={gridRef}
        args={[
          38,
          38,
          isLight ? "#c8c2b4" : "#2c2821",
          isLight ? "#dedad0" : "#181714",
        ]}
        position={[0, -1.6, -6]}
      />
      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial
          color={isLight ? BRASS_LIGHT : BRASS_DARK}
          size={0.04}
          transparent
          opacity={isLight ? 0.24 : 0.48}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}
