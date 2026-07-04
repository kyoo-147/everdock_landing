/* eslint-disable @next/next/no-img-element */
import React from "react";
import { ChevronDown, Pause, Play } from "lucide-react";
import type { Session } from "./types";
import Sparkline from "./Sparkline";

interface SessionsListProps {
  sessions: Session[];
  selectedSessionId: string;
  onSelectSession: (id: string) => void;
  onToggleStatus: (id: string, e: React.MouseEvent) => void;
  statusFilter: string;
  setStatusFilter: (filter: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function SessionsList({
  sessions,
  selectedSessionId,
  onSelectSession,
  onToggleStatus,
  statusFilter,
  setStatusFilter,
  searchQuery,
}: SessionsListProps) {
  const filtered = sessions.filter((session) => {
    if (statusFilter === "Running" && session.status !== "Running") return false;
    if (statusFilter === "Idle" && session.status !== "Idle") return false;
    if (statusFilter === "Stopped" && session.status !== "Stopped") return false;
    if (
      statusFilter === "Needs Approval" &&
      session.status !== "Needs Approval"
    )
      return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        session.name.toLowerCase().includes(q) ||
        session.workspace.toLowerCase().includes(q) ||
        (session.branch?.toLowerCase().includes(q) ?? false)
      );
    }

    return true;
  });

  const counts = {
    all: sessions.length,
    running: sessions.filter((s) => s.status === "Running").length,
    idle: sessions.filter((s) => s.status === "Idle").length,
    stopped: sessions.filter((s) => s.status === "Stopped").length,
    approval: sessions.filter((s) => s.status === "Needs Approval").length,
  };

  const iconMap: Record<
    string,
    { bg: string; label: string; color: string; logo?: string }
  > = {
    codex: {
      bg: "#eef4ff",
      label: "⌘",
      color: "#5b6cff",
      logo: "/logos/codex.svg",
    },
    claude: { bg: "#fff1e2", label: "✣", color: "#f97316" },
    antigravity: {
      bg: "#eef8ff",
      label: "A",
      color: "#60a5fa",
      logo: "/logos/google-antigravity.svg",
    },
    gemini: {
      bg: "#eef4ff",
      label: "◆",
      color: "#2563eb",
      logo: "/logos/gemini-cli.svg",
    },
    agy: { bg: "#fff7e6", label: "△", color: "#f59e0b" },
    mcp: { bg: "#ecfdf5", label: "◈", color: "#10b981" },
    refactor: { bg: "#fff1f2", label: "⟳", color: "#ef4444" },
    e2e: { bg: "#f5f3ff", label: "☑", color: "#8b5cf6" },
  };

  const statusMap: Record<string, { color: string; dot: string }> = {
    Running: { color: "#16a34a", dot: "#22c55e" },
    Idle: { color: "#d97706", dot: "#f59e0b" },
    Stopped: { color: "#ef4444", dot: "#ef4444" },
    "Needs Approval": { color: "#d97706", dot: "#f59e0b" },
  };

  const tabs = [
    { id: "All", label: "All", count: counts.all },
    { id: "Running", label: "Running", count: counts.running },
    { id: "Idle", label: "Idle", count: counts.idle },
    { id: "Stopped", label: "Stopped", count: counts.stopped },
    { id: "Needs Approval", label: "Approval", count: counts.approval },
  ];

  return (
    <section
      style={{
        width: 390,
        minWidth: 390,
        display: "flex",
        flexDirection: "column",
        background: "#ffffff",
        borderRight: "1px solid #e8edf6",
        height: "100%",
      }}
    >
      <div
        style={{
          padding: "14px 16px 10px",
          borderBottom: "1px solid #edf1f7",
        }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#0f172a",
            }}
          >
            Sessions
          </h2>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "2px 7px",
              borderRadius: 999,
              background: "#ecfdf5",
              color: "#16a34a",
              fontSize: 10,
              fontWeight: 600,
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "#22c55e",
              }}
            />
            12 live
          </span>
        </div>

        <p
          style={{
            margin: 0,
            fontSize: 11,
            color: "#94a3b8",
            fontWeight: 500,
            lineHeight: 1.35,
          }}
        >
          Manage and monitor all agent sessions across your server.
        </p>

        <div
          style={{
            display: "flex",
            gap: 2,
            marginTop: 12,
            padding: 3,
            borderRadius: 10,
            background: "#f1f5f9",
          }}
        >
          {tabs.map((tab) => {
            const active = statusFilter === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                style={{
                  flex: 1,
                  height: 30,
                  border: "none",
                  borderRadius: 8,
                  background: active ? "#ffffff" : "transparent",
                  color: active ? "#0f172a" : "#64748b",
                  boxShadow: active ? "0 1px 2px rgba(15,23,42,0.06)" : "none",
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {tab.label}{" "}
                <span style={{ opacity: 0.55, fontSize: 10 }}>{tab.count}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
          {["All Agents", "All Workspaces", "All Branches"].map((label) => (
            <button
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                height: 26,
                padding: "0 8px",
                borderRadius: 8,
                border: "1px solid #e8edf6",
                background: "#ffffff",
                color: "#64748b",
                fontSize: 10,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              {label}
              <ChevronDown style={{ width: 10, height: 10 }} />
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "8px 10px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {filtered.map((session) => {
          const selected = session.id === selectedSessionId;
          const icon = iconMap[session.iconType] ?? iconMap.codex;
          const status = statusMap[session.status];

          return (
            <button
              key={session.id}
              onClick={() => onSelectSession(session.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                minHeight: 46,
                padding: "8px 10px",
                borderRadius: 12,
                border: `1px solid ${selected ? "#dbeafe" : "#e8edf6"}`,
                background: selected ? "#f8fbff" : "#ffffff",
                boxShadow: selected ? "0 1px 2px rgba(37,99,235,0.06)" : "none",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 9,
                  background: icon.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {icon.logo ? (
                  <img
                    src={icon.logo}
                    alt={session.name}
                    style={{ width: 14, height: 14, objectFit: "contain" }}
                  />
                ) : (
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: icon.color,
                    }}
                  >
                    {icon.label}
                  </span>
                )}
              </span>

              <span style={{ flex: 1, minWidth: 0, textAlign: "left" }}>
                <span
                  style={{
                    display: "block",
                    fontSize: 12,
                    lineHeight: 1.15,
                    fontWeight: 600,
                    color: "#0f172a",
                  }}
                >
                  {session.name}
                </span>
                <span
                  style={{
                    display: "block",
                    marginTop: 3,
                    fontSize: 10,
                    lineHeight: 1.1,
                    color: "#64748b",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {session.workspace}
                  {session.branch ? ` • ${session.branch}` : ""}
                </span>
              </span>

              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  minWidth: 70,
                  fontSize: 10,
                  fontWeight: 600,
                  color: status.color,
                  justifyContent: "flex-start",
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: status.dot,
                    flexShrink: 0,
                  }}
                />
                <span>{session.status}</span>
              </span>

              <span
                style={{
                  minWidth: 56,
                  textAlign: "right",
                  fontSize: 10,
                  fontWeight: 700,
                  color: "#334155",
                  fontFamily: "ui-monospace, SFMono-Regular, monospace",
                }}
              >
                {session.runtime}
                <span
                  style={{
                    display: "block",
                    marginTop: 3,
                    fontSize: 8,
                    color: "#94a3b8",
                    fontWeight: 500,
                  }}
                >
                  {session.tokens} • {session.compute === "-" ? "—" : `${session.compute}h`}
                </span>
              </span>

              <span style={{ width: 42, height: 16, flexShrink: 0, opacity: 0.8 }}>
                {session.status === "Stopped" || session.status === "Needs Approval" ? (
                  <span
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      borderBottom: "1px dashed #d8e0ec",
                      marginTop: 7,
                    }}
                  />
                ) : (
                  <Sparkline data={session.sparklineData} color="#94b7ff" />
                )}
              </span>

              <button
                onClick={(e) => onToggleStatus(session.id, e)}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 8,
                  border: "1px solid #e8edf6",
                  background: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                {session.status === "Running" ? (
                  <Pause
                    style={{
                      width: 10,
                      height: 10,
                      fill: "#64748b",
                      stroke: "none",
                    }}
                  />
                ) : (
                  <Play
                    style={{
                      width: 10,
                      height: 10,
                      fill: "#2563eb",
                      stroke: "none",
                      marginLeft: 1,
                    }}
                  />
                )}
              </button>
            </button>
          );
        })}
      </div>
    </section>
  );
}
