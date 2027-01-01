import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";
import { usePortfolioStore } from "../state/usePortfolioStore";
import { useReducedMotion } from "../perf/useReducedMotion";

interface CameraStop {
  position: [number, number, number];
  lookAt: [number, number, number];
}

/**
 * Distinct 3D stations forming a real fly-through journey:
 * intro: close-up on the developer terminal/desk
 * profil: side pullback from the desk toward the server racks
 * projets: rising flight from the server racks up into the cloud cluster
 * stack: overhead angle focused on the interlocking mechanical gears
 * certifications: elevated orbit looking toward the cloud/hub horizon
 * contact: wide establishing view of the connected IT world
 */
const SECTION_STOPS: Record<string, CameraStop> = {
  intro: { position: [0.3, 1.85, 3.8], lookAt: [0, 1.32, -0.5] },
  profil: { position: [-4.8, 2.2, 4.6], lookAt: [-2.2, 1.25, -2.0] },
  projets: { position: [0.4, 4.6, 5.2], lookAt: [2.8, 4.1, -6.2] },
  stack: { position: [6.8, 2.9, 1.2], lookAt: [5.4, 1.4, -3.5] },
  certifications: { position: [-1.8, 5.6, 3.4], lookAt: [2.4, 3.8, -6.2] },
  contact: { position: [-0.8, 4.2, 11.4], lookAt: [0.8, 1.8, -3.2] },
};

/** GSAP-driven camera rail flying between 3D IT world stations as the user scrolls or navigates. */
export function CameraRig() {
  const { camera } = useThree();
  const activeSection = usePortfolioStore((s) => s.activeSection);
  const reducedMotion = useReducedMotion();
  const targetRef = useRef({ x: 0, y: 1.32, z: -0.5 });

  useEffect(() => {
    const stop = SECTION_STOPS[activeSection] ?? SECTION_STOPS.intro;
    if (!stop) return;

    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(targetRef.current);

    if (reducedMotion) {
      camera.position.set(...stop.position);
      targetRef.current = { x: stop.lookAt[0], y: stop.lookAt[1], z: stop.lookAt[2] };
      camera.lookAt(...stop.lookAt);
      return;
    }

    gsap.to(camera.position, {
      x: stop.position[0],
      y: stop.position[1],
      z: stop.position[2],
      duration: 1.55,
      ease: "power2.inOut",
      overwrite: "auto",
    });

    gsap.to(targetRef.current, {
      x: stop.lookAt[0],
      y: stop.lookAt[1],
      z: stop.lookAt[2],
      duration: 1.55,
      ease: "power2.inOut",
      overwrite: "auto",
      onUpdate: () => {
        camera.lookAt(targetRef.current.x, targetRef.current.y, targetRef.current.z);
      },
    });
  }, [activeSection, camera, reducedMotion]);

  return null;
}
