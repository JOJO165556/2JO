import { Component, useEffect, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { CameraRig } from "../camera/CameraRig";
import { detectInitialQualityTier, hasWebGLSupport } from "../perf/quality";
import { useReducedMotion } from "../perf/useReducedMotion";
import { usePortfolioStore } from "../state/usePortfolioStore";
import { ItWorldPrimitives } from "./ItWorldPrimitives";

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/** Lazy-loaded 3D IT world backdrop. Falls back silently to pure 2D HTML if WebGL fails. */
export default function SceneRoot() {
  const reducedMotion = useReducedMotion();
  const theme = usePortfolioStore((s) => s.theme);
  const qualityTier = usePortfolioStore((s) => s.qualityTier);
  const setQualityTier = usePortfolioStore((s) => s.setQualityTier);
  const [supported, setSupported] = useState(false);
  const isLight = theme === "light";

  useEffect(() => {
    const ok = hasWebGLSupport();
    setSupported(ok);
    if (ok) {
      setQualityTier(detectInitialQualityTier());
    }
  }, [setQualityTier]);

  if (!supported) return null;

  const dpr: [number, number] =
    qualityTier === "high" ? [1, 2] : qualityTier === "mid" ? [1, 1.5] : [1, 1];

  return (
    <WebGLErrorBoundary>
      <div
        className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ${
          isLight ? "opacity-55" : "opacity-90"
        }`}
        aria-hidden="true"
      >
        <Canvas
          camera={{ position: [0.3, 1.85, 3.8], fov: 48, near: 0.1, far: 80 }}
          dpr={dpr}
          gl={{ antialias: qualityTier !== "low", alpha: true, powerPreference: "low-power" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              "webglcontextlost",
              (event) => {
                event.preventDefault();
                setSupported(false);
              },
              false,
            );
          }}
        >
          <fog attach="fog" args={[isLight ? "#f6f5f1" : "#111110", 12, 32]} />
          <ambientLight intensity={isLight ? 1.1 : 0.9} />
          <directionalLight position={[6, 10, 8]} intensity={1.35} color="#f5e6cf" />
          <pointLight position={[-4.2, 3.2, -2]} intensity={isLight ? 0.65 : 1.1} color={isLight ? "#9e6319" : "#d99a4e"} />
          <pointLight position={[2.8, 4.6, -5.6]} intensity={0.9} color="#eceae4" />

          <PerformanceMonitor
            onDecline={() => {
              setQualityTier(qualityTier === "high" ? "mid" : "low");
            }}
          />

          <CameraRig />
          <ItWorldPrimitives tier={qualityTier} reducedMotion={reducedMotion} isLight={isLight} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
