import React from "react";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/IBMPlexMono";
import { interpolate, useCurrentFrame } from "remotion";
import { PrivacyBlurMask } from "../components/MotionShowcasePrimitives";
import { clamp, rupiah, type ShowcaseLang } from "./theme";

export const { fontFamily: INTER_FONT } = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const { fontFamily: AGY_MONO } = loadJetBrains("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

/**
 * Self-contained Antigravity 2.0 neutral dark-graphite design tokens.
 * Strictly isolated from any user target source code palette (e.g. Velolynx #090d16 navy/Neumorphic).
 */
export const AGY = {
  windowBg: "#111214",
  sidebarBg: "#151619",
  canvasBg: "#18191d",
  surface: "#202228",
  surfaceHover: "#282b33",
  codeBg: "#121316",
  border: "rgba(255, 255, 255, 0.085)",
  borderStrong: "rgba(255, 255, 255, 0.14)",
  text: "#e8eaed",
  textMuted: "#9aa0a6",
  textDim: "#6f7680",
  blue: "#8ab4f8",
  blueSolid: "#3b7ded",
  blueSoftBg: "rgba(138, 180, 248, 0.12)",
  green: "#81c995",
  greenSoftBg: "rgba(129, 201, 149, 0.12)",
  amber: "#fdd663",
  amberSoftBg: "rgba(253, 214, 99, 0.12)",
  red: "#f28b82",
  redSoftBg: "rgba(242, 139, 130, 0.14)",
  shadowModal: "0 20px 54px rgba(0, 0, 0, 0.62)",
} as const;

export type IdeFocusScenario =
  | "beginner-prompt"
  | "flag-prompt"
  | "ui-bug-audit"
  | "session-brain"
  | "reuse-skills"
  | "reuse-remotion"
  | "data-privacy"
  | "duration-budget"
  | "hardware-gpu"
  | "auto-cleanup";

export const AntigravityPrismMark: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label="Antigravity">
    <path
      d="M12 2.8L20.6 19.6H16.2L12 11.4L7.8 19.6H3.4L12 2.8Z"
      fill={AGY.blue}
    />
    <path d="M8.8 16.5H15.2" stroke={AGY.text} strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const SmallDocIcon: React.FC<{ color?: string }> = ({ color = AGY.textMuted }) => (
  <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6" />
  </svg>
);

/**
 * Full 1440x960 authentic Antigravity 2.0 Desktop IDE Stage.
 * Renders neutral graphite chrome: Left Navigation Rail + Center Conversation Thread & Composer
 * + Right Auxiliary Pane (Files Changed / Artifacts / Terminals / Subagents).
 */
export const AntigravityIdeStage: React.FC<{
  scenario: IdeFocusScenario;
  typedChars?: number;
  dataMode?: "real" | "mock" | "censored";
  fixApplied?: boolean;
  lang?: ShowcaseLang;
}> = ({ scenario, typedChars = 999, dataMode = "censored", fixApplied = false, lang = "id" }) => {
  const frame = useCurrentFrame();
  const caretOn = Math.floor(frame / 10) % 2 === 0;
  const isEn = lang === "en";

  const isNaturalPrompt = scenario === "beginner-prompt";
  const promptString = isNaturalPrompt
    ? isEn
      ? "Create a Mobile ERP promo video from this source code with customer privacy masking."
      : "Buatkan video promo Mobile ERP dari source code ini, sensor data pelanggan."
    : "Use code-to-motion --promo --regular_mode --tilt_shift_macro --data=censored --landscape";
  const visiblePrompt = promptString.slice(
    0,
    Math.max(0, Math.min(promptString.length, Math.round(typedChars)))
  );

  const activeNav =
    scenario === "reuse-skills"
      ? "Skills & Customizations"
      : scenario === "session-brain"
        ? "Projects"
        : "New Conversation";

  const activeAuxTab: "Files Changed" | "Artifacts" | "Terminals" | "Subagents" =
    scenario === "ui-bug-audit"
      ? "Files Changed"
      : scenario === "reuse-remotion" ||
          scenario === "duration-budget" ||
          scenario === "hardware-gpu" ||
          scenario === "auto-cleanup"
        ? "Terminals"
        : "Artifacts";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: AGY.canvasBg,
        fontFamily: INTER_FONT,
        color: AGY.text,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Top Antigravity 2.0 Minimal Window Titlebar */}
      <div
        style={{
          height: 46,
          padding: "0 18px",
          borderBottom: `1px solid ${AGY.border}`,
          backgroundColor: AGY.windowBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <div style={{ display: "flex", gap: 6, marginRight: 4 }}>
            <span style={{ width: 10, height: 10, borderRadius: 9999, backgroundColor: "#ed6a5e" }} />
            <span style={{ width: 10, height: 10, borderRadius: 9999, backgroundColor: "#f4bf4f" }} />
            <span style={{ width: 10, height: 10, borderRadius: 9999, backgroundColor: "#61c554" }} />
          </div>
          <AntigravityPrismMark size={19} />
          <span style={{ fontSize: 14.5, fontWeight: 600, letterSpacing: "-0.015em", color: AGY.text }}>
            Antigravity
          </span>
          <span style={{ color: AGY.textDim, fontSize: 13 }}>/</span>
          <span
            style={{
              fontFamily: AGY_MONO,
              fontSize: 12,
              color: AGY.textMuted,
              backgroundColor: AGY.surface,
              border: `1px solid ${AGY.border}`,
              padding: "2px 9px",
              borderRadius: 6,
            }}
          >
            velolynx-mobile-erp
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontFamily: AGY_MONO,
              fontSize: 11,
              fontWeight: 600,
              color: AGY.amber,
              backgroundColor: AGY.amberSoftBg,
              border: `1px solid rgba(253, 214, 99, 0.28)`,
              padding: "3px 9px",
              borderRadius: 6,
            }}
          >
            code-to-motion · Beta v0.9
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: AGY.blue,
              backgroundColor: AGY.blueSoftBg,
              border: `1px solid rgba(138, 180, 248, 0.24)`,
              padding: "3px 10px",
              borderRadius: 6,
            }}
          >
            Planning
          </span>
        </div>
      </div>

      {/* Main 3-Pane IDE Body */}
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        {/* 1. Left Sidebar Rail (Neutral Charcoal) */}
        <div
          style={{
            width: 244,
            borderRight: `1px solid ${AGY.border}`,
            backgroundColor: AGY.sidebarBg,
            padding: "14px 10px",
            display: "flex",
            flexDirection: "column",
            gap: 5,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              padding: "8px 12px",
              borderRadius: 9,
              backgroundColor: AGY.surface,
              border: `1px solid ${AGY.borderStrong}`,
              fontSize: 13,
              fontWeight: 600,
              color: AGY.text,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span>+ New Conversation</span>
            <span style={{ fontFamily: AGY_MONO, fontSize: 10.5, color: AGY.textDim }}>Ctrl+L</span>
          </div>

          {[
            { name: "Inbox", tag: "" },
            { name: "Projects", tag: "2" },
            { name: "Scheduled Tasks", tag: "" },
            { name: "Skills & Customizations", tag: "19" },
            { name: "Settings", tag: "" },
          ].map((nav) => {
            const active = nav.name === activeNav;
            return (
              <div
                key={nav.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "7px 10px",
                  borderRadius: 8,
                  backgroundColor: active ? AGY.surface : "transparent",
                  fontSize: 13,
                  fontWeight: active ? 600 : 400,
                  color: active ? AGY.text : AGY.textMuted,
                }}
              >
                <span>{nav.name}</span>
                {nav.tag ? (
                  <span
                    style={{
                      fontFamily: AGY_MONO,
                      fontSize: 10.5,
                      color: active ? AGY.blue : AGY.textDim,
                    }}
                  >
                    {nav.tag}
                  </span>
                ) : null}
              </div>
            );
          })}

          <div
            style={{
              marginTop: 14,
              fontSize: 11,
              fontWeight: 600,
              color: AGY.textDim,
              letterSpacing: "0.04em",
              padding: "0 10px",
            }}
          >
            TARGET REPOSITORY FILES
          </div>
          {[
            { f: "src/app/dashboard/page.tsx", st: "PARSED" },
            { f: "src/app/inventory/page.tsx", st: "PARSED" },
            { f: "src/components/ai/topup-token-modal.tsx", st: scenario === "ui-bug-audit" ? "AUDIT" : "OK" },
          ].map((row) => (
            <div
              key={row.f}
              style={{
                padding: "6px 10px",
                borderRadius: 7,
                backgroundColor: row.st === "AUDIT" ? AGY.amberSoftBg : "transparent",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 6,
                fontFamily: AGY_MONO,
                fontSize: 11,
              }}
            >
              <span style={{ color: AGY.textMuted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {row.f}
              </span>
              <span style={{ color: row.st === "AUDIT" ? AGY.amber : AGY.green, fontWeight: 600, flexShrink: 0 }}>
                {row.st}
              </span>
            </div>
          ))}

          <div
            style={{
              marginTop: "auto",
              padding: "10px 10px",
              borderTop: `1px solid ${AGY.border}`,
              display: "flex",
              flexDirection: "column",
              gap: 4,
              fontSize: 11.5,
              color: AGY.textMuted,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ width: 7, height: 7, borderRadius: 9999, backgroundColor: AGY.green }} />
              <span>Local Runtime · Dedicated GPU</span>
            </div>
            <div style={{ fontFamily: AGY_MONO, fontSize: 10.5, color: AGY.textDim }}>
              brain.json cached (8.41 KB)
            </div>
          </div>
        </div>

        {/* 2. Center Conversation Thread & Bottom Composer */}
        <div
          style={{
            flex: 1,
            borderRight: `1px solid ${AGY.border}`,
            backgroundColor: AGY.canvasBg,
            display: "flex",
            flexDirection: "column",
            padding: "18px 24px 16px",
            gap: 14,
            minWidth: 0,
          }}
        >
          {/* User Prompt Bubble */}
          <div
            style={{
              alignSelf: "flex-end",
              maxWidth: "88%",
              padding: "12px 16px",
              borderRadius: 14,
              backgroundColor: AGY.surface,
              border: `1px solid ${AGY.borderStrong}`,
            }}
          >
            <div style={{ fontSize: 11, color: AGY.textDim, marginBottom: 4, fontWeight: 600 }}>
              {isNaturalPrompt ? (isEn ? "You · Natural Prompt" : "You · Prompt Santai") : "You · Dynamic Flag Mode"}
            </div>
            <div
              style={{
                fontFamily: isNaturalPrompt ? INTER_FONT : AGY_MONO,
                fontSize: 13.5,
                lineHeight: 1.5,
                color: AGY.text,
              }}
            >
              {visiblePrompt}
              <span
                style={{
                  display: "inline-block",
                  width: 6,
                  height: 14,
                  marginLeft: 2,
                  backgroundColor: AGY.blue,
                  verticalAlign: "text-bottom",
                  opacity: caretOn ? 1 : 0,
                }}
              />
            </div>
          </div>

          {/* Agent Thought + Tool Call Timeline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: AGY.textDim }}>
              <AntigravityPrismMark size={15} />
              <span>Thought for 3s</span>
              <span>·</span>
              <span style={{ color: AGY.green }}>99.9% Token Saved</span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              {[
                { label: "Ran session_brain.py init", val: "8.41 KB", c: AGY.green },
                { label: "Preflight UI Audit", val: "220 files", c: AGY.amber },
                { label: "Reused local skills + Remotion", val: "19 skills", c: AGY.blue },
              ].map((pill) => (
                <div
                  key={pill.label}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "5px 10px",
                    borderRadius: 8,
                    backgroundColor: AGY.surface,
                    border: `1px solid ${AGY.border}`,
                    fontSize: 11.5,
                    color: AGY.textMuted,
                  }}
                >
                  <SmallDocIcon color={pill.c} />
                  <span>{pill.label}</span>
                  <span style={{ fontFamily: AGY_MONO, color: pill.c, fontWeight: 600 }}>{pill.val}</span>
                </div>
              ))}
            </div>

            {/* Clean Flat Agent Markdown Message */}
            <div
              style={{
                padding: "14px 16px",
                borderRadius: 12,
                backgroundColor: "#1b1d22",
                border: `1px solid ${AGY.border}`,
                display: "flex",
                flexDirection: "column",
                gap: 9,
              }}
            >
              <div style={{ fontSize: 13.5, lineHeight: 1.55, color: AGY.text }}>
                {isEn ? (
                  <>
                    Source code <span style={{ fontFamily: AGY_MONO, color: AGY.blue }}>velolynx-mobile-erp</span>{" "}
                    parsed 1:1 from <span style={{ fontFamily: AGY_MONO }}>app-shell.tsx</span>,{" "}
                    <span style={{ fontFamily: AGY_MONO }}>product-sales-ring.tsx</span>, and{" "}
                    <span style={{ fontFamily: AGY_MONO }}>metaball-bottom-dock.tsx</span>.
                  </>
                ) : (
                  <>
                    Source code <span style={{ fontFamily: AGY_MONO, color: AGY.blue }}>velolynx-mobile-erp</span>{" "}
                    diparsing 1:1 dari <span style={{ fontFamily: AGY_MONO }}>app-shell.tsx</span>,{" "}
                    <span style={{ fontFamily: AGY_MONO }}>product-sales-ring.tsx</span>, dan{" "}
                    <span style={{ fontFamily: AGY_MONO }}>metaball-bottom-dock.tsx</span>.
                  </>
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {[
                  { lbl: "Extract 1:1 Shell, Brand SVG, Ring & Metaball Dock", st: "Done", c: AGY.green },
                  {
                    lbl: isEn
                      ? "2-Layer Preflight UI/UX Audit (issues caught)"
                      : "2-Layer Preflight UI/UX Audit (bug ditemukan)",
                    st: scenario === "ui-bug-audit" && !fixApplied ? "117 items" : "Done",
                    c: AGY.amber,
                  },
                  { lbl: "Privacy Gate (--data=" + dataMode + ") & Local GPU", st: "Ready", c: AGY.blue },
                ].map((step) => (
                  <div
                    key={step.lbl}
                    style={{
                      padding: "7px 10px",
                      borderRadius: 8,
                      backgroundColor: AGY.codeBg,
                      border: `1px solid ${AGY.border}`,
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 12,
                    }}
                  >
                    <span style={{ color: AGY.textMuted }}>{step.lbl}</span>
                    <span style={{ fontFamily: AGY_MONO, color: step.c, fontWeight: 600 }}>{step.st}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Authentic Bottom Docked Composer */}
          <div
            style={{
              marginTop: "auto",
              padding: "12px 14px",
              borderRadius: 16,
              backgroundColor: AGY.surface,
              border: `1px solid ${AGY.borderStrong}`,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: AGY.textMuted }}>
              <span
                style={{
                  fontFamily: AGY_MONO,
                  fontSize: 11.5,
                  color: AGY.blue,
                  padding: "2px 8px",
                  borderRadius: 6,
                  backgroundColor: AGY.blueSoftBg,
                }}
              >
                @velolynx-mobile-erp
              </span>
              <span>{isEn ? "Type a prompt or use /command..." : "Ketik prompt atau gunakan /command..."}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: 7, fontSize: 11.5, color: AGY.textMuted }}>
                <span style={{ padding: "4px 9px", borderRadius: 7, backgroundColor: AGY.canvasBg, border: `1px solid ${AGY.border}` }}>+</span>
                <span style={{ padding: "4px 9px", borderRadius: 7, backgroundColor: AGY.canvasBg, border: `1px solid ${AGY.border}`, fontFamily: AGY_MONO }}>/</span>
                <span style={{ padding: "4px 9px", borderRadius: 7, backgroundColor: AGY.canvasBg, border: `1px solid ${AGY.border}` }}>Planning</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    padding: "4px 11px",
                    borderRadius: 8,
                    backgroundColor: AGY.amberSoftBg,
                    border: "1px solid rgba(253, 214, 99, 0.35)",
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: AGY.amber,
                  }}
                >
                  {isEn ? "Frontier Reasoning (Pro High)" : "Model Rata Kanan (Pro High)"}
                </div>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 9999,
                    backgroundColor: AGY.blueSolid,
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  -&gt;
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Right Auxiliary Pane (Files Changed / Artifacts / Terminals / Subagents) */}
        <div
          style={{
            width: 472,
            backgroundColor: AGY.sidebarBg,
            display: "flex",
            flexDirection: "column",
            flexShrink: 0,
          }}
        >
          {/* Native Flat IDE Tab Strip */}
          <div
            style={{
              height: 40,
              borderBottom: `1px solid ${AGY.border}`,
              padding: "0 14px",
              display: "flex",
              alignItems: "stretch",
              gap: 16,
              backgroundColor: AGY.windowBg,
            }}
          >
            {(["Files Changed", "Artifacts", "Terminals", "Subagents"] as const).map((tab) => {
              const isAct = tab === activeAuxTab;
              return (
                <div
                  key={tab}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: 12,
                    fontWeight: isAct ? 600 : 400,
                    color: isAct ? AGY.text : AGY.textDim,
                    borderBottom: isAct ? `2px solid ${AGY.blue}` : "2px solid transparent",
                  }}
                >
                  {tab}
                </div>
              );
            })}
          </div>

          <div
            style={{
              padding: "16px 18px",
              fontFamily: AGY_MONO,
              fontSize: 12,
              lineHeight: 1.6,
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {scenario === "ui-bug-audit" ? (
              <>
                <div style={{ color: AGY.amber, fontWeight: 700, fontFamily: INTER_FONT, fontSize: 13 }}>
                  Preflight UI/UX Audit · Velolynx Source Code
                </div>
                <div style={{ borderRadius: 10, backgroundColor: AGY.codeBg, border: `1px solid ${AGY.border}`, overflow: "hidden" }}>
                  <div style={{ padding: "8px 12px", borderBottom: `1px solid ${AGY.border}`, color: AGY.blue, fontSize: 11.5 }}>
                    src/components/ai/topup-token-modal.tsx:497
                  </div>
                  <div style={{ padding: "10px 12px", fontSize: 11.5, display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ color: AGY.textDim }}>496   &lt;div className=&quot;flex justify-between&quot;&gt;</div>
                    <div
                      style={{
                        padding: "4px 8px",
                        borderRadius: 6,
                        backgroundColor: fixApplied ? AGY.greenSoftBg : AGY.redSoftBg,
                        color: fixApplied ? AGY.green : AGY.red,
                      }}
                    >
                      {fixApplied
                        ? isEn
                          ? '+497   <button aria-label="Close modal" onClick={onClose}>'
                          : '+497   <button aria-label="Tutup modal" onClick={onClose}>'
                        : '-497   <button onClick={onClose} className="w-8 h-8">'}
                    </div>
                    <div style={{ color: AGY.textDim }}>498     &lt;X className=&quot;w-4 h-4&quot; /&gt;&lt;/button&gt;</div>
                  </div>
                </div>
                <div style={{ padding: "12px 14px", borderRadius: 10, backgroundColor: AGY.surface, border: `1px solid ${AGY.border}`, display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ color: AGY.text, fontWeight: 600 }}>
                    {isEn ? "220 UI Files Audited:" : "220 File UI Diperiksa:"}
                  </div>
                  <div style={{ color: AGY.amber }}>
                    {isEn ? "- icon-button-missing-aria: 13 findings" : "- icon-button-missing-aria: 13 temuan"}
                  </div>
                  <div style={{ color: AGY.red }}>
                    {isEn ? "- hardcoded-dark-backdrop (overlay): 1 finding" : "- hardcoded-dark-backdrop (overlay): 1 temuan"}
                  </div>
                  <div style={{ color: AGY.textMuted }}>
                    {isEn ? "- table-missing-overflow-scroll: 12 findings" : "- table-missing-overflow-scroll: 12 temuan"}
                  </div>
                </div>
              </>
            ) : scenario === "session-brain" ? (
              <>
                <div style={{ color: AGY.green, fontWeight: 700, fontFamily: INTER_FONT, fontSize: 13 }}>
                  Artifact: .code-to-motion/brain.json
                </div>
                <div style={{ padding: "12px 14px", borderRadius: 10, backgroundColor: AGY.codeBg, border: `1px solid ${AGY.border}`, fontSize: 11.5 }}>
                  <div style={{ color: AGY.textDim }}>{"// CACHE HIT · Zero full-repo rescan"}</div>
                  <div>&quot;scannedFiles&quot;: <span style={{ color: AGY.blue }}>220</span>,</div>
                  <div>&quot;rawSourceBytes&quot;: <span style={{ color: AGY.red }}>&quot;8.65 MB&quot;</span>,</div>
                  <div>&quot;brainJsonBytes&quot;: <span style={{ color: AGY.green }}>&quot;8.41 KB&quot;</span>,</div>
                  <div>&quot;uiArchitecture&quot;: <span style={{ color: AGY.amber }}>&quot;1:1 Blueprint&quot;</span>,</div>
                  <div>&quot;tokenReduction&quot;: <span style={{ color: AGY.green, fontWeight: 700 }}>&quot;99.8%&quot;</span></div>
                </div>
                <div style={{ padding: "11px 13px", borderRadius: 10, backgroundColor: AGY.surface, border: `1px solid ${AGY.border}`, fontFamily: INTER_FONT, fontSize: 12.5, color: AGY.textMuted }}>
                  {isEn
                    ? "Fresh sessions load color tokens, AppShell, and 1:1 UI blueprint in milliseconds."
                    : "Sesi baru langsung memuat token warna, AppShell, dan blueprint UI dalam hitungan milidetik."}
                </div>
              </>
            ) : scenario === "hardware-gpu" || scenario === "auto-cleanup" || scenario === "duration-budget" || scenario === "reuse-remotion" ? (
              <>
                <div style={{ color: AGY.textMuted, fontSize: 11.5 }}>
                  PS C:\Users\budic\develop\code-to-motion&gt;
                </div>
                <div style={{ padding: "14px 14px", borderRadius: 10, backgroundColor: AGY.codeBg, border: `1px solid ${AGY.border}`, fontSize: 11.5, display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
                  {scenario === "hardware-gpu" ? (
                    <>
                      <div style={{ color: AGY.blue }}>uv run render_director.py render --mode auto</div>
                      <div style={{ color: AGY.green }}>[GPU] Dedicated GPU active (ANGLE Hardware)</div>
                      <div style={{ color: AGY.green }}>[TIME] Dedicated GPU: 27.1s (vs 205s CPU)</div>
                      <div style={{ color: AGY.textMuted }}>
                        {isEn ? "Speedup: 7.5x faster with zero cloud quota" : "Speedup: 7.5x lebih cepat tanpa kuota cloud"}
                      </div>
                    </>
                  ) : scenario === "auto-cleanup" ? (
                    <>
                      <div style={{ color: AGY.blue }}>uv run render_director.py cleanup</div>
                      <div style={{ color: AGY.green }}>[OK] Purged temp Chromium profiles</div>
                      <div style={{ color: AGY.green }}>[OK] Removed unused public WAV staging files</div>
                      <div style={{ color: AGY.green }}>[OK] Proof frames compressed to JPEG</div>
                    </>
                  ) : scenario === "duration-budget" ? (
                    <>
                      <div style={{ color: AGY.blue }}>uv run audio_studio.py build</div>
                      <div style={{ color: AGY.green }}>Duration: 135.00s (4,050 frames @ 30fps)</div>
                      <div style={{ color: AGY.green }}>Speed scale: 1.000x · 0 Overruns</div>
                      <div style={{ color: AGY.textMuted }}>Zero atempo speedup on human voiceover</div>
                    </>
                  ) : (
                    <>
                      <div style={{ color: AGY.blue }}>uv run render_director.py detect</div>
                      <div style={{ color: AGY.green }}>[REUSE] promo-video/node_modules/remotion</div>
                      <div style={{ color: AGY.textMuted }}>Remotion 4.0.545 + headless Chromium ready</div>
                      <div style={{ color: AGY.green }}>0 MB redownloaded · Instant composition add</div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <div style={{ color: AGY.blue, fontWeight: 700, fontFamily: INTER_FONT, fontSize: 13 }}>
                  {scenario === "reuse-skills"
                    ? "Companion Skills Reused Locally"
                    : "1:1 Source Preview (--data=" + dataMode + ")"}
                </div>
                <div style={{ padding: "12px 14px", borderRadius: 10, backgroundColor: AGY.surface, border: `1px solid ${AGY.border}`, display: "flex", flexDirection: "column", gap: 8 }}>
                  {scenario === "reuse-skills" ? (
                    <>
                      <div style={{ color: AGY.green }}>[REUSE] 19 local/global skills detected</div>
                      <div style={{ color: AGY.textMuted }}>antislop*, marketing-psychology, copywriting, remotion-*</div>
                      <div style={{ color: AGY.blue }}>Download skipped: 0 KB redownloaded</div>
                    </>
                  ) : (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: INTER_FONT, fontSize: 12.5 }}>
                        <span style={{ color: AGY.textMuted }}>Omzet Sinkron Velolynx</span>
                        <span style={{ fontFamily: AGY_MONO, color: AGY.green }}>--data={dataMode}</span>
                      </div>
                      <div style={{ fontFamily: INTER_FONT, fontSize: 22, fontWeight: 700, color: AGY.text }}>
                        {dataMode === "mock" ? rupiah(15400000) : rupiah(48750000)}
                      </div>
                      <div style={{ fontFamily: INTER_FONT, fontSize: 12.5 }}>
                        {dataMode === "censored" ? (
                          <PrivacyBlurMask blurPx={6} variant="field" showBadge badgeText="SENSOR">
                            <span>Brand Partner · 82EBS · Rp 82.000</span>
                          </PrivacyBlurMask>
                        ) : (
                          <span style={{ color: AGY.textMuted }}>RUBELLE TOP · 82EBS</span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </>
            )}

            <div
              style={{
                marginTop: "auto",
                padding: "9px 12px",
                borderRadius: 8,
                backgroundColor: AGY.codeBg,
                border: `1px solid ${AGY.border}`,
                color: AGY.textMuted,
                fontSize: 11,
              }}
            >
              [READY] Antigravity 2.0 · Session Brain · 19 Skills · Dedicated GPU
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
