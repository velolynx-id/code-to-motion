import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  UnifiedPageCamera,
  FocusRegion,
  FocusCard3D,
  SMOOTH_3D_SWEEP,
  buildCameraMovementPath,
  interpolateFStop,
  resolveTempoPreset,
} from "./components/UnifiedPageCamera";
import { ScrollPopupSelect } from "./components/ScrollPopupSelect";
import { TouchEffectSurface } from "./components/TouchEffectSurface";
import { CursorSpotOverlay } from "./components/CursorSpotOverlay";
import { SlideFocusDeck, StackingProductDeck } from "./components/SlideAndStackChoreography";
import { Gallery3DMotion } from "./components/Gallery3DMotion";
import {
  AnimatedNumber,
  CinematicChart,
  SynergyNodeGraph,
} from "./components/DataAndSynergyMotion";
import { Mobile3DMockup } from "./components/Mobile3DMockup";
import { MobileContextSwitcher } from "./components/MobileContextSwitcher";
import { CinematicKineticText, type KineticBeat } from "./components/CinematicKineticText";
import { resolveCutScene } from "./components/CinemaTransitions";

const TEMPO = resolveTempoPreset("regular_mode");
const TRANSITION_FRAMES = TEMPO.transitionFrames; // 16f
const SCENE_1_FRAMES = 96;
const SCENE_2_FRAMES = 96;
const SCENE_3_FRAMES = 84;
const SCENE_4_FRAMES = 92;

export const TOTAL_SAMPLE_FRAMES =
  SCENE_1_FRAMES + SCENE_2_FRAMES + SCENE_3_FRAMES + SCENE_4_FRAMES - 3 * TRANSITION_FRAMES; // 320f (10.67s @ 30fps)

const FONT_SANS = "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
const FONT_MONO = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const BEATS: KineticBeat[] = [
  {
    id: "beat-1-interaction",
    startFrame: 4,
    endFrame: 78,
    contextLead: "Cursor Spot + Tactile Touch + Scroll Rack",
    line1: "Authentic Code UI",
    line2Accent: "Optical Rack Focus",
    accent: "primary",
    portraitZone: "bottom-impact",
  },
  {
    id: "beat-2-synergy",
    startFrame: 86,
    endFrame: 158,
    contextLead: "Charts, Node Synergy & Stacked Decks",
    line1: "Dynamic Data Flows",
    line2Accent: "Zero Static Boxes",
    accent: "cyan",
    portraitZone: "bottom-impact",
  },
  {
    id: "beat-3-gallery",
    startFrame: 166,
    endFrame: 226,
    contextLead: "Context-Adaptive 3D Orbital Summary",
    line1: "Orbit Every Feature",
    line2Accent: "Any Product Domain",
    accent: "primary",
    portraitZone: "bottom-impact",
  },
  {
    id: "beat-4-mobile",
    startFrame: 234,
    endFrame: 316,
    contextLead: "WebGL 3D Mobile + Swipe Gestures",
    line1: "Motion Engine v2",
    line2Accent: "Ready For Production",
    accent: "success",
    portraitZone: "bottom-impact",
  },
];

const SceneProInteraction: React.FC = () => {
  const frame = useCurrentFrame();
  const rackFStop = interpolateFStop(frame, [16, 62], [1.8, 3.0]);
  const dropdownFocus = interpolate(frame, [8, 22, 62, 74], [0.42, 1, 1, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const metricFocus = interpolate(frame, [46, 66], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const keyframes = buildCameraMovementPath({
    movement: "frog-to-front",
    durationFrames: SCENE_1_FRAMES,
    baseScale: 1.05,
    peakScale: 1.18,
    focusX: 0,
    focusY: -120,
  });

  return (
    <UnifiedPageCamera
      canvasWidth={1440}
      canvasHeight={960}
      surfaceBase="#0b101b"
      borderColor="rgba(148, 163, 184, 0.16)"
      fontFamily={FONT_SANS}
      accentGlow="rgba(59, 130, 246, 0.16)"
      motionCurve="expo-snap"
      perceptualZoom
      perspective={1220}
      fStop={rackFStop}
      keyframes={keyframes}
    >
      <div
        style={{
          position: "relative",
          padding: "46px 310px",
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
            paddingBottom: 16,
          }}
        >
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, color: "#f8fafc" }}>
              Workspace Tier & Telemetry
            </div>
            <div style={{ fontSize: 12.5, color: "#94a3b8", marginTop: 2 }}>
              --cursor_spot | --touch_mode_effect | --scroll_pop_up
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                padding: "6px 12px",
                borderRadius: 10,
                backgroundColor: "rgba(16, 185, 129, 0.16)",
                border: "1px solid rgba(52, 211, 153, 0.36)",
                fontSize: 13.5,
                fontWeight: 800,
                color: "#34d399",
              }}
            >
              <AnimatedNumber
                value={12840}
                startFrame={10}
                durationFrames={48}
                locale="en-US"
                suffix=" req/s"
              />
            </div>
            <span
              style={{
                padding: "6px 12px",
                borderRadius: 10,
                backgroundColor: "rgba(59, 130, 246, 0.16)",
                border: "1px solid rgba(96, 165, 250, 0.34)",
                fontFamily: FONT_MONO,
                fontSize: 12,
                fontWeight: 700,
                color: "#93c5fd",
              }}
            >
              f/{rackFStop.toFixed(1)}
            </span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "330px 1fr", gap: 22, alignItems: "start" }}>
          <FocusRegion
            focus={dropdownFocus}
            fStop={rackFStop}
            popScale={1.03}
            accentColor={frame < 64 ? "rgba(59, 130, 246, 0.85)" : undefined}
            glowColor="rgba(59, 130, 246, 0.34)"
            borderRadius={18}
          >
            <TouchEffectSurface
              effects={["tactile_touch", "highlighted_animated_prismatic_line", "water_ripple"]}
              pressFrame={14}
              active
              allowOverflow
              borderRadius={18}
              surfaceBg="#111827"
              accentColor="#3b82f6"
              glowColor="rgba(59, 130, 246, 0.45)"
            >
              <div style={{ padding: 18 }}>
                <ScrollPopupSelect
                  label="Environment Profile"
                  width="100%"
                  openFrame={14}
                  lockFrame={48}
                  closeFrame={62}
                  selectedIndex={2}
                  motionCurve="ease-bicubic"
                  options={[
                    { value: "dev", label: "Sandbox Node", hint: "Dev" },
                    { value: "staging", label: "Staging Cluster", hint: "QA" },
                    { value: "prod", label: "Production Edge", hint: "Live" },
                    { value: "global", label: "Global Mesh", hint: "Multi" },
                  ]}
                />
              </div>
            </TouchEffectSurface>
          </FocusRegion>

          <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            <FocusRegion
              focus={metricFocus}
              fStop={rackFStop}
              popScale={1.05}
              accentColor={frame >= 50 ? "rgba(16, 185, 129, 0.88)" : undefined}
              glowColor="rgba(16, 185, 129, 0.36)"
              sweepFrame={54}
              borderRadius={18}
            >
              <div
                style={{
                  padding: 20,
                  borderRadius: 18,
                  background: "linear-gradient(155deg, #102826 0%, #0f172a 100%)",
                  border: "1px solid rgba(52, 211, 153, 0.42)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: "#34d399" }}>
                  ACTIVE ROUTE STATUS
                </div>
                <div style={{ fontSize: 25, fontWeight: 800, color: "#ffffff" }}>
                  {frame >= 48 ? "Production Edge" : "Selecting..."}
                </div>
                <div style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.4 }}>
                  Zero downtime deploy routing with real-time edge verification.
                </div>
              </div>
            </FocusRegion>

            <FocusCard3D
              enterFrame={50}
              width="100%"
              annotationLabel="Verified Metric Lock"
              annotationFontSize={15}
              accentBorder="rgba(59, 130, 246, 0.72)"
              surfaceBg="#0f172a"
            >
              <div
                style={{
                  padding: "16px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600 }}>P99 Latency</div>
                  <div style={{ fontSize: 24, fontWeight: 900, color: "#f8fafc", marginTop: 2 }}>
                    <AnimatedNumber value={14} from={68} startFrame={52} durationFrames={28} suffix=" ms" />
                  </div>
                </div>
                <div
                  style={{
                    padding: "7px 14px",
                    borderRadius: 9999,
                    backgroundColor: "rgba(59, 130, 246, 0.18)",
                    color: "#93c5fd",
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  99.98% SLA
                </div>
              </div>
            </FocusCard3D>
          </div>
        </div>

        <CursorSpotOverlay
          effect="water_ripple"
          motionCurve="ease-bicubic"
          waypoints={[
            { frame: 4, x: 520, y: 120 },
            { frame: 14, x: 465, y: 186, click: true, label: "Open Profile" },
            { frame: 48, x: 465, y: 318, click: true, label: "Select Edge" },
            { frame: 66, x: 1010, y: 332, click: true },
          ]}
        />
      </div>
    </UnifiedPageCamera>
  );
};

const SceneDataAndStack: React.FC = () => {
  const frame = useCurrentFrame();
  const activeNode = frame >= 64 ? "api" : "ui";

  return (
    <AbsoluteFill style={{ padding: "110px 64px 560px", fontFamily: FONT_SANS }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 36, height: "100%" }}>
        <SlideFocusDeck
          switchFrames={[44]}
          direction="left"
          transitionFrames={20}
          fStop={2.2}
          height={420}
          slides={[
            <div
              key="chart-slide"
              style={{
                height: "100%",
                padding: 28,
                borderRadius: 24,
                backgroundColor: "#0e1526",
                border: "1.5px solid rgba(56, 189, 248, 0.35)",
                boxShadow: "0 30px 80px rgba(0, 0, 0, 0.72)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxSizing: "border-box",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#38bdf8" }}>
                    --chart_animation + --number_animation
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: "#f8fafc", marginTop: 4 }}>
                    Weekly Throughput Growth
                  </div>
                </div>
                <div style={{ fontSize: 32, fontWeight: 900, color: "#34d399" }}>
                  <AnimatedNumber value={284} startFrame={6} durationFrames={32} prefix="+" suffix="%" />
                </div>
              </div>
              <CinematicChart
                variant="area"
                width={880}
                height={250}
                startFrame={4}
                durationFrames={36}
                accentColor="#38bdf8"
                chartId="bench-area"
                data={[
                  { label: "Mon", value: 34 },
                  { label: "Tue", value: 52 },
                  { label: "Wed", value: 49 },
                  { label: "Thu", value: 78 },
                  { label: "Fri", value: 94 },
                  { label: "Sat", value: 118 },
                  { label: "Sun", value: 142 },
                ]}
              />
            </div>,
            <div
              key="node-slide"
              style={{
                height: "100%",
                padding: 24,
                borderRadius: 24,
                backgroundColor: "#0e1526",
                border: "1.5px solid rgba(99, 102, 241, 0.42)",
                boxShadow: "0 30px 80px rgba(0, 0, 0, 0.72)",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: "#a5b4fc" }}>
                --node_animation (Synergy Flow + f/2.0 DOF)
              </div>
              <SynergyNodeGraph
                width={890}
                height={330}
                startFrame={40}
                fStop={2.0}
                activeNodeId={activeNode}
                cameraAngle={{ rx: 5, ry: -4, rz: 0, perspective: 1250 }}
                nodes={[
                  { id: "ui", xPct: 18, yPct: 30, label: "Client UI", subtitle: "Live Events", accentColor: "#38bdf8" },
                  { id: "api", xPct: 50, yPct: 54, label: "Sync Engine", subtitle: "Real-Time Bus", accentColor: "#34d399" },
                  { id: "db", xPct: 82, yPct: 26, label: "Primary Store", subtitle: "Atomic Commit", accentColor: "#818cf8" },
                  { id: "alert", xPct: 82, yPct: 78, label: "Audit Stream", subtitle: "Instant Log", accentColor: "#f472b6" },
                ]}
                edges={[
                  { from: "ui", to: "api", color: "#38bdf8", activeAtFrame: 42 },
                  { from: "api", to: "db", color: "#34d399", activeAtFrame: 50 },
                  { from: "api", to: "alert", color: "#f472b6", activeAtFrame: 56 },
                ]}
              />
            </div>,
          ]}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#94a3b8" }}>
            --stacking_content (Multi-Module Z-Deck)
          </div>
          <StackingProductDeck
            switchFrames={[34, 64]}
            height={300}
            fStop={2.6}
            cards={[
              { title: "01. Real Component Extractor", desc: "Audits TSX DOM + Tailwind + CSS tokens without guessing.", accent: "#3b82f6" },
              { title: "02. Studio Multi-Provider VO", desc: "Natural 1.000x narration with ElevenLabs, OpenAI, Local, or opt-in Gemini.", accent: "#10b981" },
              { title: "03. Pro Film Rigs & Transitions", desc: "Frog-view paths, optical f-stop rack focus, and custom --cut_scene mixes.", accent: "#8b5cf6" },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  height: "100%",
                  padding: "34px 32px",
                  borderRadius: 24,
                  background: "linear-gradient(145deg, #131c31 0%, #0b1120 100%)",
                  border: `1.6px solid ${item.accent}88`,
                  boxShadow: "0 26px 65px rgba(0, 0, 0, 0.85)",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 800, color: item.accent }}>MODULE STACK</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#f8fafc" }}>{item.title}</div>
                <div style={{ fontSize: 17, color: "#cbd5e1", lineHeight: 1.45 }}>{item.desc}</div>
              </div>
            ))}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SceneGallery3D: React.FC = () => {
  const frame = useCurrentFrame();
  const focusIdx = frame >= 46 ? 1 : -1;

  const iconSvg = (d: string) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 220, fontFamily: FONT_SANS }}>
      <Gallery3DMotion
        explodeFrame={8}
        focusIndex={focusIdx}
        orbitRadiusX={300}
        orbitRadiusY={155}
        orbitTiltDeg={15}
        cameraAngle="isometric"
        fStop={2.2}
        width={940}
        height={660}
        cardWidth={210}
        centerContent={
          <TouchEffectSurface
            effects={["back_glow", "highlighted_animated_prismatic_line"]}
            active
            borderRadius={28}
            surfaceBg="#0f172a"
            glowColor="rgba(59, 130, 246, 0.55)"
          >
            <div style={{ padding: "26px 32px", textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#60a5fa", letterSpacing: "0.08em" }}>
                --3D_GALERY_MOTION
              </div>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#ffffff", marginTop: 4 }}>
                App Core Hub
              </div>
              <div style={{ fontSize: 13.5, color: "#94a3b8", marginTop: 4 }}>
                Context-Adaptive Orbit
              </div>
            </div>
          </TouchEffectSurface>
        }
        features={[
          { id: "auth", label: "Auth Shield", subtitle: "SSO & Roles", accentColor: "#38bdf8", icon: iconSvg("M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z") },
          { id: "sync", label: "Realtime Bus", subtitle: "Sub-50ms", accentColor: "#34d399", icon: iconSvg("M13 2L3 14h9l-1 8 10-12h-9l1-8z") },
          { id: "chart", label: "Live Metrics", subtitle: "Auto Trends", accentColor: "#a78bfa", icon: iconSvg("M3 3v18h18M7 14l4-4 4 3 5-6") },
          { id: "pay", label: "Smart Billing", subtitle: "Automated", accentColor: "#fbbf24", icon: iconSvg("M2 7h20v14H2zM2 11h20") },
          { id: "api", label: "Webhook Mesh", subtitle: "Signed Hooks", accentColor: "#f472b6", icon: iconSvg("M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71") },
          { id: "log", label: "Audit Trail", subtitle: "Trace Every Op", accentColor: "#60a5fa", icon: iconSvg("M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11") },
        ]}
      />
    </AbsoluteFill>
  );
};

const SceneMobile3DSwipe: React.FC = () => {
  const frame = useCurrentFrame();
  const sweepT = interpolate(frame, [0, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SMOOTH_3D_SWEEP,
  });

  const rotateY = interpolate(sweepT, [0, 1], [-44, 0]) + Math.sin(frame * 0.06) * 1.1;
  const rotateX = interpolate(sweepT, [0, 1], [16, 0]);
  const scale = interpolate(sweepT, [0, 1], [0.85, 0.92]);
  const translateY = -140 + Math.cos(frame * 0.05) * 3;

  return (
    <Mobile3DMockup
      width={440}
      rotateX={rotateX}
      rotateY={rotateY}
      scale={scale}
      translateY={translateY}
      glareStartFrame={16}
      glareDuration={28}
      accentColor="#10b981"
      screenBg="#080d18"
      fontFamily={FONT_SANS}
      showStatusBar
    >
      <div
        style={{
          height: "100%",
          width: "100%",
          padding: "74px 22px 34px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(180deg, #0b1220 0%, #050912 100%)",
          color: "#f8fafc",
          boxSizing: "border-box",
          fontFamily: FONT_SANS,
        }}
      >
        <div style={{ fontSize: 17, fontWeight: 800, color: "#f8fafc" }}>
          Mobile Context Switch
        </div>

        <MobileContextSwitcher
          mode="swipe_use_button"
          switchFrames={[26, 54]}
          transitionFrames={16}
          height={490}
          touchEffects={["tactile_touch", "water_ripple", "back_glow"]}
          panels={[
            {
              id: "overview",
              label: "Metrics",
              buttonLabel: "Metrics",
              accentColor: "#3b82f6",
              content: (
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div style={{ fontSize: 14, color: "#94a3b8", fontWeight: 700 }}>Active Requests</div>
                  <div style={{ fontSize: 38, fontWeight: 900, color: "#60a5fa" }}>
                    <AnimatedNumber value={9842} startFrame={6} durationFrames={24} locale="en-US" />
                  </div>
                  <CinematicChart
                    variant="bar"
                    width={290}
                    height={190}
                    startFrame={8}
                    durationFrames={24}
                    accentColor="#3b82f6"
                    secondaryColor="#10b981"
                    data={[
                      { label: "Q1", value: 42 },
                      { label: "Q2", value: 68 },
                      { label: "Q3", value: 86 },
                      { label: "Q4", value: 112 },
                    ]}
                  />
                </div>
              ),
            },
            {
              id: "sync",
              label: "Sync",
              buttonLabel: "Health",
              accentColor: "#10b981",
              content: (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ fontSize: 14, color: "#34d399", fontWeight: 700 }}>Cluster Status</div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: "#ffffff" }}>All Regions Healthy</div>
                  <CinematicChart
                    variant="donut"
                    width={290}
                    height={190}
                    startFrame={36}
                    durationFrames={24}
                    centerLabel="Uptime"
                    valueSuffix="%"
                    data={[
                      { label: "Edge", value: 64, color: "#10b981" },
                      { label: "Core", value: 26, color: "#38bdf8" },
                      { label: "Cache", value: 10, color: "#818cf8" },
                    ]}
                  />
                </div>
              ),
            },
            {
              id: "done",
              label: "Ship",
              buttonLabel: "Deploy",
              accentColor: "#8b5cf6",
              content: (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ fontSize: 14, color: "#c4b5fd", fontWeight: 700 }}>Release Verified</div>
                  <div style={{ fontSize: 30, fontWeight: 900, color: "#ffffff" }}>Build Ready</div>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 16,
                      backgroundColor: "rgba(139, 92, 246, 0.16)",
                      border: "1px solid rgba(167, 139, 250, 0.45)",
                      fontSize: 14,
                      color: "#e2e8f0",
                      lineHeight: 1.45,
                    }}
                  >
                    Tactile button switch + WebGL mobile framing validated at 30 fps.
                  </div>
                </div>
              ),
            },
          ]}
        />

        <div style={{ fontSize: 12.5, color: "#94a3b8", textAlign: "center" }}>
          --swipe_use_button | --touch_mode_effect
        </div>
      </div>
    </Mobile3DMockup>
  );
};

export const SampleScene: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 24%, #111c33 0%, #070b14 56%, #03050a 100%)",
      }}
    >
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_1_FRAMES}>
          <SceneProInteraction />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={resolveCutScene("mix", { transitionIndex: 0, tempo: "regular_mode", accentColor: "#3b82f6" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_2_FRAMES}>
          <SceneDataAndStack />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={resolveCutScene("mix", { transitionIndex: 1, tempo: "regular_mode", accentColor: "#10b981" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_3_FRAMES}>
          <SceneGallery3D />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={resolveCutScene("mix", { transitionIndex: 2, tempo: "regular_mode", accentColor: "#8b5cf6" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_4_FRAMES}>
          <SceneMobile3DSwipe />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <CinematicKineticText
        beats={BEATS}
        show
        showContextLead
        fontSans={FONT_SANS}
      />
    </AbsoluteFill>
  );
};
