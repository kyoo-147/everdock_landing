/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";
import { Copy, MoreHorizontal, Play, Settings } from "lucide-react";
import type { Session } from "./types";

interface SessionDetailsProps {
  session: Session | null;
  onClose?: () => void;
  onToggleStatus: (id: string, e: React.MouseEvent) => void;
}

export default function SessionDetails({
  session,
  onToggleStatus,
}: SessionDetailsProps) {
  const [cpuVal, setCpuVal] = useState(0);
  const [memVal, setMemVal] = useState(0);
  const [gpuVal, setGpuVal] = useState(0);
  const [netVal, setNetVal] = useState(0);
  const [runtimeSeconds, setRuntimeSeconds] = useState(0);
  const [activeDetailTab, setActiveDetailTab] = useState("Overview");

  useEffect(() => {
    if (!session) return;
    setCpuVal(session.resourceUsage.cpu);
    setMemVal(session.resourceUsage.memory);
    setGpuVal(session.resourceUsage.gpu);
    setNetVal(session.resourceUsage.network);
    setRuntimeSeconds(session.runtimeSeconds);
  }, [session]);

  useEffect(() => {
    if (!session || session.status !== "Running") return;
    const timer = window.setInterval(() => {
      setCpuVal((p) => Math.max(10, Math.min(95, p + (Math.random() > 0.5 ? 2 : -2))));
      setMemVal((p) => Math.max(10, Math.min(90, p + (Math.random() > 0.5 ? 1 : -1))));
      setGpuVal((p) => Math.max(0, Math.min(99, p + (Math.random() > 0.5 ? 1 : -1))));
      setNetVal((p) => Math.max(3, Math.min(80, p + (Math.random() > 0.5 ? 2 : -2))));
      setRuntimeSeconds((p) => p + 1);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [session]);

  useEffect(() => {
    setActiveDetailTab("Overview");
  }, [session?.id]);

  if (!session) {
    return <div style={{ flex: 1, background: "#ffffff" }} />;
  }

  const formatRuntime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h ${m}m ${s}s`;
  };

  const topStats = [
    { label: "WORKSPACE", value: session.workspace },
    { label: "BRANCH", value: session.branch ?? "main" },
    { label: "STARTED", value: session.startedTime.replace("Today, ", "") },
    { label: "DURATION", value: formatRuntime(runtimeSeconds) },
    { label: "SESSION ID", value: session.sessionId },
  ];

  const terminalLines = [
    "$ pnpm build",
    "> oneclick-crm@ build /workspace",
    "> turbo run build",
    "• Packages in scope: @crm/web, @crm/api, @crm/db",
    "• Running build in 3 packages",
    "@crm/db:build: cache hit, replaying logs 8a1d9c3f",
    "@crm/api:build: ✓ Done in 4.2s",
    "@crm/web:build: ✓ Done in 6.1s",
    "",
    "✓ Build completed in 10.6s",
    "$ _",
  ];

  const displayTerminalLines = [
    "$ pnpm build",
    "> oneclick-crm@ build /workspace",
    "> turbo run build",
    "* Packages in scope: @crm/web, @crm/api, @crm/db",
    "* Running build in 3 packages",
    "@crm/db:build: cache hit, replaying logs 8a1d9c3f",
    "@crm/api:build: OK Done in 4.2s",
    "@crm/web:build: OK Done in 6.1s",
    "",
    "OK Build completed in 10.6s",
    "$ _",
  ];

  const detailTabs = ["Overview", "Terminal", "Files", "Config", "Metrics", "Logs", "Events"];

  const panelTitle =
    activeDetailTab === "Overview" ? "Live Terminal" : activeDetailTab;

  const panelLines =
    activeDetailTab === "Overview" || activeDetailTab === "Terminal"
      ? displayTerminalLines
      : activeDetailTab === "Files"
        ? [
            "src/app/page.tsx",
            "src/components/dashboard-preview/dashboard-preview.tsx",
            "src/components/agent-sessions-dashboard/SessionDetails.tsx",
            "public/logos/codex.svg",
            "$ 4 files open",
          ]
        : activeDetailTab === "Config"
          ? [
              "workspace: oneclick-crm",
              "branch: main",
              "runtime: pnpm build",
              "auto-attach: enabled",
              "$ config synced",
            ]
          : activeDetailTab === "Metrics"
            ? [
                "cpu.avg: 28%",
                "memory.avg: 52%",
                "gpu.avg: 9%",
                "network.avg: 32 Mbps",
                "$ metrics streaming",
              ]
            : activeDetailTab === "Logs"
              ? [
                  "> replaying build logs",
                  "@crm/db: cache hit 8a1d9c3f",
                  "@crm/api: OK response 200",
                  "@crm/web: OK bundle emitted",
                  "$ logs attached",
                ]
              : [
                  "11:42 Session started",
                  "11:43 Workspace connected",
                  "11:44 Task linked",
                  "11:47 Build started",
                  "$ event stream live",
                ];

  return (
    <section
      style={{
        flex: 1,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          padding: "14px 16px 12px",
          borderBottom: "1px solid #edf1f7",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: "#eef4ff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <img
                src="/logos/codex.svg"
                alt={session.name}
                style={{ width: 18, height: 18, objectFit: "contain" }}
              />
            </span>
            <span>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#0f172a",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {session.name}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "2px 8px",
                    borderRadius: 999,
                    background: "#ecfdf5",
                    color: "#16a34a",
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#22c55e",
                    }}
                  />
                  Running
                </span>
              </span>
              <span
                style={{
                  display: "block",
                  marginTop: 4,
                  fontSize: 11,
                  color: "#94a3b8",
                  fontWeight: 500,
                }}
              >
                since {session.startedTime.replace("Today, ", "")}
              </span>
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              onClick={(e) => onToggleStatus(session.id, e)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                height: 32,
                padding: "0 12px",
                borderRadius: 8,
                border: "1px solid #bfdbfe",
                background: "#eff6ff",
                color: "#2563eb",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <Play style={{ width: 12, height: 12, fill: "#2563eb", stroke: "none" }} />
              Attach
            </button>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                height: 32,
                padding: "0 12px",
                borderRadius: 8,
                border: "1px solid #e8edf6",
                background: "#ffffff",
                color: "#475569",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <Settings style={{ width: 12, height: 12 }} />
              Inspect
            </button>
            <button
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                border: "1px solid #e8edf6",
                background: "#ffffff",
                color: "#94a3b8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <MoreHorizontal style={{ width: 14, height: 14 }} />
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            gap: 14,
            marginTop: 12,
            paddingTop: 10,
            borderTop: "1px solid #f1f5f9",
          }}
        >
          {topStats.map((item) => (
            <div key={item.label} style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: 9,
                  color: "#94a3b8",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontSize: 10.5,
                  color: "#334155",
                  fontWeight: 600,
                  fontFamily: "ui-monospace, SFMono-Regular, monospace",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                  {item.value}
                </span>
                {item.label === "SESSION ID" ? (
                  <Copy style={{ width: 10, height: 10, color: "#94a3b8" }} />
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: 18,
            marginTop: 12,
            paddingTop: 12,
            borderTop: "1px solid #f1f5f9",
          }}
        >
          {detailTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveDetailTab(tab)}
                style={{
                  border: "none",
                  background: "transparent",
                  color: activeDetailTab === tab ? "#2563eb" : "#64748b",
                  fontSize: 12,
                  fontWeight: 600,
                  padding: 0,
                  cursor: "pointer",
                  borderBottom:
                    activeDetailTab === tab
                      ? "2px solid #2563eb"
                      : "2px solid transparent",
                  paddingBottom: 8,
                }}
              >
                {tab}
              </button>
            ))}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 260px",
          gap: 12,
          padding: 14,
          background: "#f8fbff",
          flex: 1,
          minHeight: 0,
        }}
      >
        <div style={{ display: "grid", gridTemplateRows: "240px 118px 58px", gap: 12 }}>
          <div
            style={{
              borderRadius: 14,
              background: "#ffffff",
              border: "1px solid #e8edf6",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: 34,
                padding: "0 14px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "#0f172a",
                color: "#ffffff",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <span style={{ opacity: 0.65 }}>{">_"}</span>
              <span>{panelTitle}</span>
              <span style={{ opacity: 0.45, fontSize: 10 }}>Follow</span>
            </div>
            <div
              style={{
                margin: 0,
                padding: "14px",
                height: "calc(100% - 34px)",
                background: "#0b0f19",
                fontSize: 11,
                lineHeight: 1.55,
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
                whiteSpace: "pre-wrap",
              }}
            >
              {panelLines.map((line, index) => (
                <div
                  key={`${index}-${line}`}
                  style={{
                    color: line.startsWith("$")
                      ? "#f8fafc"
                      : line.startsWith(">")
                        ? "#e2e8f0"
                        : line.startsWith("*")
                          ? "#cbd5e1"
                          : line.includes("Done") || line.startsWith("OK")
                            ? "#4ade80"
                            : line.includes("@crm/")
                              ? "#93c5fd"
                              : "#e5e7eb",
                  }}
                >
                  {line || "\u00a0"}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div
              style={{
                borderRadius: 14,
                background: "#ffffff",
                border: "1px solid #e8edf6",
                padding: "12px 14px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>
                  Recent Actions
                </span>
                <span style={{ fontSize: 11, color: "#2563eb", fontWeight: 600 }}>
                  View all
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  "pushed 2 commits",
                  "ran pnpm build",
                  "updated checkout.ts",
                ].map((item, index) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: 11,
                      color: "#334155",
                    }}
                  >
                    <span
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: ["#f59e0b", "#22c55e", "#8b5cf6"][index],
                        }}
                      />
                      {item}
                    </span>
                    <span style={{ color: "#94a3b8" }}>{["4m ago", "6m ago", "8m ago"][index]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                borderRadius: 14,
                background: "#ffffff",
                border: "1px solid #e8edf6",
                padding: "12px 14px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>
                  Session Timeline
                </span>
                <span style={{ fontSize: 11, color: "#2563eb", fontWeight: 600 }}>
                  View full
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["Session started", "11:42 AM"],
                  ["Workspace connected", "11:43 AM"],
                  ["Task linked", "11:44 AM"],
                ].map(([label, time], index) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: 11,
                      color: "#334155",
                    }}
                  >
                    <span
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: ["#22c55e", "#3b82f6", "#8b5cf6"][index],
                        }}
                      />
                      {label}
                    </span>
                    <span style={{ color: "#94a3b8" }}>{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            {[
              ["TOKENS USED", "128.4K"],
              ["COMPUTE HOURS", "0.68"],
              ["ESTIMATED COST", "$1.93"],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  borderRadius: 14,
                  background: "#ffffff",
                  border: "1px solid #e8edf6",
                  padding: "10px 14px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "#94a3b8",
                    letterSpacing: "0.05em",
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateRows: "102px 126px 1fr", gap: 12 }}>
          <div
            style={{
              borderRadius: 14,
              background: "#ffffff",
              border: "1px solid #e8edf6",
              padding: "12px 14px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>
                Linked Task
              </span>
              <span style={{ fontSize: 11, color: "#2563eb", fontWeight: 600 }}>
                View Task
              </span>
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#334155" }}>
              Code review for checkout flow
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 12,
                fontSize: 11,
                color: "#64748b",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  alt="Alex Morgan"
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
                Alex Morgan
              </span>
              <span style={{ color: "#94a3b8" }}>In Progress</span>
            </div>
          </div>

          <div
            style={{
              borderRadius: 14,
              background: "#ffffff",
              border: "1px solid #e8edf6",
              padding: "12px 14px",
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#0f172a",
                marginBottom: 12,
              }}
            >
              Resource Usage
            </div>
            {[
              ["CPU", cpuVal, "#3b82f6", "%"],
              ["Memory", memVal, "#8b5cf6", "%"],
              ["GPU", gpuVal, "#f59e0b", "%"],
              ["Network", netVal, "#22c55e", " Mbps"],
            ].map(([label, value, color, unit]) => (
              <div key={label} style={{ marginBottom: 10 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: 11,
                    color: "#64748b",
                    marginBottom: 5,
                  }}
                >
                  <span>{label}</span>
                  <span>{value}{unit}</span>
                </div>
                <div
                  style={{
                    height: 4,
                    borderRadius: 999,
                    background: "#eef2f7",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.min(Number(value), 100)}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: String(color),
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div />
        </div>
      </div>
    </section>
  );
}
