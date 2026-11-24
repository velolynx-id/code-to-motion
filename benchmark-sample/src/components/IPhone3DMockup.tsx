import React, { useEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";

export interface IPhone3DMockupProps {
  /** Outer displayed width in CSS px when straight-on at scale=1 */
  width: number;
  /** Positive tilts top away / reveals bottom titanium rail & USB-C port (degrees) */
  rotateX?: number;
  /** Positive rotates right edge away / reveals left titanium rail & volume buttons (degrees) */
  rotateY?: number;
  /** Clockwise roll in degrees */
  rotateZ?: number;
  translateX?: number;
  translateY?: number;
  scale?: number;
  opacity?: number;
  /** Diagonal glass glare sweep timing (local scene frames) */
  glareStartFrame?: number;
  glareDuration?: number;
  /** Rim accent light tint color (hex) */
  accentColor?: string;
  /** OLED screen background behind child screen */
  screenBg?: string;
  /** Font family for iOS status bar */
  fontFamily?: string;
  /** Show native iOS status bar flanking Dynamic Island */
  showStatusBar?: boolean;
  children: React.ReactNode;
}

const FOV_DEG = 34;
const FOV_RAD = (FOV_DEG * Math.PI) / 180;
const PX_PER_UNIT = 100;

const BODY_W = 4.16;
const BODY_H = 8.72;
const BODY_RADIUS = 0.62;
const CORE_DEPTH = 0.44;
const BEVEL_THICKNESS = 0.065;
const BEVEL_SIZE = 0.052;
const FRONT_FACE_Z = CORE_DEPTH / 2 + BEVEL_THICKNESS;
const FRONT_GLASS_Z = FRONT_FACE_Z + 0.004;

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

const StudioEnvironment: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const { gl, scene } = useThree();

  const envRT = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color("#070b14");

    const topBox = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 12),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#ffffff").multiplyScalar(3.2),
        side: THREE.DoubleSide,
      })
    );
    topBox.position.set(0, 11, 4);
    topBox.rotation.x = Math.PI / 2.2;
    envScene.add(topBox);

    const leftStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(5, 22),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#e2efff").multiplyScalar(4.0),
        side: THREE.DoubleSide,
      })
    );
    leftStrip.position.set(-12, 1, 5);
    leftStrip.rotation.y = Math.PI / 2.4;
    envScene.add(leftStrip);

    const rightStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(5, 22),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#cfe4ff").multiplyScalar(3.6),
        side: THREE.DoubleSide,
      })
    );
    rightStrip.position.set(12, 1, 5);
    rightStrip.rotation.y = -Math.PI / 2.4;
    envScene.add(rightStrip);

    const accentPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(accentColor).multiplyScalar(2.4),
        side: THREE.DoubleSide,
      })
    );
    accentPanel.position.set(0, -6, -9);
    envScene.add(accentPanel);

    const frontFill = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#94a3b8").multiplyScalar(1.3),
        side: THREE.DoubleSide,
      })
    );
    frontFill.position.set(0, 2, 14);
    frontFill.rotation.y = Math.PI;
    envScene.add(frontFill);

    const rt = pmrem.fromScene(envScene, 0.035);
    pmrem.dispose();
    return rt;
  }, [gl, accentColor]);

  useEffect(() => {
    const prev = scene.environment;
    scene.environment = envRT.texture;
    return () => {
      scene.environment = prev;
      envRT.dispose();
    };
  }, [scene, envRT]);

  return null;
};

interface HardwareMeshProps {
  posX: number;
  posY: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  accentColor: string;
}

const IPhone16ProHardwareMesh: React.FC<HardwareMeshProps> = ({
  posX,
  posY,
  rotX,
  rotY,
  rotZ,
  scale,
  accentColor,
}) => {
  const geometries = useMemo(() => {
    const bodyShape = createRoundedRectShape(BODY_W, BODY_H, BODY_RADIUS);
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: CORE_DEPTH,
      bevelEnabled: true,
      bevelThickness: BEVEL_THICKNESS,
      bevelSize: BEVEL_SIZE,
      bevelSegments: 10,
      curveSegments: 28,
    });
    bodyGeo.translate(0, 0, -CORE_DEPTH / 2);
    bodyGeo.computeVertexNormals();

    const frontShape = createRoundedRectShape(BODY_W - 0.12, BODY_H - 0.12, BODY_RADIUS - 0.06);
    const frontGeo = new THREE.ShapeGeometry(frontShape, 28);

    const backShape = createRoundedRectShape(BODY_W - 0.16, BODY_H - 0.16, BODY_RADIUS - 0.08);
    const backGeo = new THREE.ShapeGeometry(backShape, 24);

    const camPlateShape = createRoundedRectShape(1.74, 1.74, 0.36);
    const camPlateGeo = new THREE.ExtrudeGeometry(camPlateShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 5,
      curveSegments: 16,
    });

    const makeBtn = (height: number) => {
      const s = createRoundedRectShape(0.08, height, 0.036);
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.09,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.014,
        bevelSegments: 4,
      });
      g.translate(0, 0, -0.045);
      return g;
    };

    const actionBtnGeo = makeBtn(0.32);
    const volBtnGeo = makeBtn(0.62);
    const powerBtnGeo = makeBtn(0.92);

    const lensRingGeo = new THREE.CylinderGeometry(0.34, 0.35, 0.12, 32);
    lensRingGeo.rotateX(Math.PI / 2);
    const lensGlassGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.13, 28);
    lensGlassGeo.rotateX(Math.PI / 2);

    const usbcShape = createRoundedRectShape(0.42, 0.12, 0.055);
    const usbcGeo = new THREE.ShapeGeometry(usbcShape, 12);

    return {
      bodyGeo,
      frontGeo,
      backGeo,
      camPlateGeo,
      actionBtnGeo,
      volBtnGeo,
      powerBtnGeo,
      lensRingGeo,
      lensGlassGeo,
      usbcGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const materials = useMemo(() => {
    const titanium = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#b4bfd1"),
      metalness: 0.92,
      roughness: 0.19,
      clearcoat: 0.65,
      clearcoatRoughness: 0.14,
      envMapIntensity: 2.8,
    });
    const titaniumBright = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#d5deec"),
      metalness: 0.95,
      roughness: 0.14,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      envMapIntensity: 3.1,
    });
    const antenna = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#2b3342"),
      metalness: 0.35,
      roughness: 0.55,
    });
    const frontGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#04060b"),
      metalness: 0.12,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.6,
    });
    const backGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1e2533"),
      metalness: 0.25,
      roughness: 0.32,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.6,
    });
    const lensGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#071022"),
      metalness: 0.2,
      roughness: 0.04,
      clearcoat: 1.0,
      envMapIntensity: 2.5,
    });
    const darkPort = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#07090e"),
      metalness: 0.6,
      roughness: 0.4,
    });
    return { titanium, titaniumBright, antenna, frontGlass, backGlass, lensGlass, darkPort };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  const railX = BODY_W / 2 + BEVEL_SIZE;
  const railY = BODY_H / 2 + BEVEL_SIZE;
  const euler = useMemo(() => new THREE.Euler(rotX, rotY, rotZ, "ZYX"), [rotX, rotY, rotZ]);

  return (
    <>
      <StudioEnvironment accentColor={accentColor} />
      <ambientLight intensity={0.45} color="#cbd5e1" />
      <directionalLight position={[7, 9, 11]} intensity={2.6} color="#ffffff" />
      <directionalLight position={[-9, 3, 6]} intensity={2.1} color="#dbeafe" />
      <directionalLight position={[8, -5, -7]} intensity={1.8} color={accentColor} />

      <group position={[posX, posY, 0]} rotation={euler} scale={[scale, scale, scale]}>
        <mesh geometry={geometries.bodyGeo} material={materials.titanium} />
        <mesh geometry={geometries.frontGeo} material={materials.frontGlass} position={[0, 0, FRONT_FACE_Z + 0.001]} />
        <mesh geometry={geometries.backGeo} material={materials.backGlass} position={[0, 0, -(FRONT_FACE_Z + 0.001)]} rotation={[0, Math.PI, 0]} />

        <group position={[-0.92, 2.72, -(FRONT_FACE_Z + 0.09)]}>
          <mesh geometry={geometries.camPlateGeo} material={materials.backGlass} />
          {[[-0.42, 0.42], [-0.42, -0.42], [0.42, 0.0]].map(([cx, cy], idx) => (
            <group key={idx} position={[cx, cy, -0.05]}>
              <mesh geometry={geometries.lensRingGeo} material={materials.titaniumBright} />
              <mesh geometry={geometries.lensGlassGeo} material={materials.lensGlass} position={[0, 0, -0.01]} />
            </group>
          ))}
        </group>

        <mesh geometry={geometries.actionBtnGeo} material={materials.titaniumBright} position={[-railX - 0.02, 2.38, 0]} />
        <mesh geometry={geometries.volBtnGeo} material={materials.titaniumBright} position={[-railX - 0.02, 1.56, 0]} />
        <mesh geometry={geometries.volBtnGeo} material={materials.titaniumBright} position={[-railX - 0.02, 0.78, 0]} />
        <mesh geometry={geometries.powerBtnGeo} material={materials.titaniumBright} position={[railX + 0.02, 1.38, 0]} />
        <mesh geometry={geometries.volBtnGeo} material={materials.titanium} position={[railX + 0.01, -1.52, 0]} />

        {[-railX - 0.001, railX + 0.001].map((ax, i) => (
          <React.Fragment key={i}>
            <mesh position={[ax, 3.45, 0]} material={materials.antenna}><boxGeometry args={[0.015, 0.07, 0.28]} /></mesh>
            <mesh position={[ax, -3.45, 0]} material={materials.antenna}><boxGeometry args={[0.015, 0.07, 0.28]} /></mesh>
          </React.Fragment>
        ))}

        <mesh geometry={geometries.usbcGeo} material={materials.darkPort} position={[0, -railY - 0.002, 0]} rotation={[Math.PI / 2, 0, 0]} />
        {[-0.75, -0.58, -0.41, 0.41, 0.58, 0.75].map((sx, idx) => (
          <mesh key={idx} position={[sx, -railY - 0.002, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.darkPort}>
            <circleGeometry args={[0.032, 12]} />
          </mesh>
        ))}
      </group>
    </>
  );
};

/**
 * Real WebGL PBR 3D iPhone 16 Pro Titanium hardware model via @remotion/three
 * with mathematically pixel-locked Retina 390x844 React OLED overlay.
 */
export const IPhone3DMockup: React.FC<IPhone3DMockupProps> = ({
  width,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  translateX = 0,
  translateY = 0,
  scale = 1,
  opacity = 1,
  glareStartFrame = 18,
  glareDuration = 42,
  accentColor = "#3b82f6",
  screenBg = "#090d16",
  fontFamily = "Inter, system-ui, sans-serif",
  showStatusBar = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const { width: vpW, height: vpH } = useVideoConfig();

  const focalPx = (vpH / 2) / Math.tan(FOV_RAD / 2);
  const camZ = focalPx / PX_PER_UNIT;
  const logicalOuterW = (BODY_W + 2 * BEVEL_SIZE) * PX_PER_UNIT;
  const renderScale = (width / logicalOuterW) * scale;

  const rxRad = (-rotateX * Math.PI) / 180;
  const ryRad = (rotateY * Math.PI) / 180;
  const rzRad = (-rotateZ * Math.PI) / 180;

  const posX = translateX / PX_PER_UNIT;
  const posY = -translateY / PX_PER_UNIT;
  const frontGlassZPx = FRONT_GLASS_Z * PX_PER_UNIT;

  const glareP = interpolate(frame, [glareStartFrame, glareStartFrame + glareDuration], [-0.35, 1.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glareOpacity =
    frame >= glareStartFrame && frame <= glareStartFrame + glareDuration
      ? Math.sin(
          interpolate(frame, [glareStartFrame, glareStartFrame + glareDuration], [0, Math.PI], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        ) * 0.22
      : 0;

  const shadowShiftX = -rotateY * 1.4;
  const shadowShiftY = 44 + rotateX * 1.1;

  return (
    <AbsoluteFill style={{ opacity, pointerEvents: "none" }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: width * 0.88,
            height: width * 1.92,
            borderRadius: width * 0.2,
            background:
              "radial-gradient(ellipse at 50% 48%, rgba(2, 5, 12, 0.82) 0%, rgba(2, 5, 12, 0.35) 56%, transparent 78%)",
            transform: `translate3d(${(translateX + shadowShiftX).toFixed(1)}px, ${(translateY + shadowShiftY).toFixed(1)}px, 0px)`,
            filter: "blur(36px)",
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill>
        <ThreeCanvas
          width={vpW}
          height={vpH}
          camera={{ position: [0, 0, camZ], fov: FOV_DEG, near: 0.1, far: 200 }}
          gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.12 }}
          style={{ width: vpW, height: vpH, background: "transparent" }}
        >
          <IPhone16ProHardwareMesh
            posX={posX}
            posY={posY}
            rotX={rxRad}
            rotY={ryRad}
            rotZ={rzRad}
            scale={renderScale}
            accentColor={accentColor}
          />
        </ThreeCanvas>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          perspective: `${focalPx.toFixed(2)}px`,
          perspectiveOrigin: "50% 50%",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "relative",
            width: 390,
            height: 844,
            borderRadius: 48,
            backgroundColor: screenBg,
            overflow: "hidden",
            fontFamily,
            boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.08)",
            transformStyle: "preserve-3d",
            transform: `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0px) scale3d(${renderScale.toFixed(5)}, ${renderScale.toFixed(5)}, ${renderScale.toFixed(5)}) rotateZ(${rotateZ.toFixed(3)}deg) rotateY(${rotateY.toFixed(3)}deg) rotateX(${rotateX.toFixed(3)}deg) translateZ(${frontGlassZPx.toFixed(2)}px)`,
            backfaceVisibility: "hidden",
          }}
        >
          <div style={{ position: "relative", width: "100%", height: "100%" }}>{children}</div>

          {showStatusBar ? (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 50,
                padding: "14px 26px 0 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                zIndex: 60,
                pointerEvents: "none",
              }}
            >
              <span style={{ fontSize: 13.5, fontWeight: 700, letterSpacing: "0.01em", color: "#f8fafc", fontVariantNumeric: "tabular-nums" }}>
                09:41
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <svg width="15" height="11" viewBox="0 0 15 11" fill="#f8fafc">
                  <rect x="0" y="7" width="2.4" height="4" rx="0.8" />
                  <rect x="3.8" y="5" width="2.4" height="6" rx="0.8" />
                  <rect x="7.6" y="2.8" width="2.4" height="8.2" rx="0.8" />
                  <rect x="11.4" y="0.5" width="2.4" height="10.5" rx="0.8" />
                </svg>
                <div style={{ width: 22, height: 11, borderRadius: 3.5, border: "1.3px solid rgba(248, 250, 252, 0.72)", padding: 1.5, display: "flex", alignItems: "center" }}>
                  <div style={{ width: "82%", height: "100%", borderRadius: 1.5, backgroundColor: "#f8fafc" }} />
                </div>
              </div>
            </div>
          ) : null}

          <div
            style={{
              position: "absolute",
              top: 11,
              left: "50%",
              transform: "translateX(-50%)",
              width: 112,
              height: 30,
              borderRadius: 9999,
              backgroundColor: "#020306",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.65)",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingRight: 11,
              zIndex: 65,
            }}
          >
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: 9999,
                background: "radial-gradient(circle at 35% 35%, #38bdf8 0%, #1d4ed8 32%, #090d16 74%)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 8,
              left: "50%",
              transform: "translateX(-50%)",
              width: 132,
              height: 4.5,
              borderRadius: 9999,
              backgroundColor: "rgba(248, 250, 252, 0.44)",
              zIndex: 65,
            }}
          />

          {glareOpacity > 0.004 ? (
            <div
              style={{
                position: "absolute",
                inset: -120,
                background:
                  "linear-gradient(112deg, transparent 36%, rgba(255, 255, 255, 0.24) 49%, rgba(191, 219, 254, 0.34) 51%, transparent 64%)",
                transform: `translateX(${((glareP - 0.5) * 780).toFixed(1)}px)`,
                opacity: glareOpacity,
                zIndex: 70,
              }}
            />
          ) : null}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
