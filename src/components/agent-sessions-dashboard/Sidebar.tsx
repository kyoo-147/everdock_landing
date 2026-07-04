/* eslint-disable @next/next/no-img-element */
import React from "react";
import {
  Bot,
  CheckSquare,
  ChevronDown,
  Cpu,
  Folder,
  GitBranch,
  LayoutGrid,
  Settings,
  Terminal,
  Tv,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const items = [
    { id: "control", label: "Mission Control", icon: LayoutGrid },
    { id: "agents", label: "Agents", icon: Bot },
    { id: "sessions", label: "Sessions", icon: Terminal, badge: "12 live" },
    { id: "tasks", label: "Tasks", icon: CheckSquare },
    { id: "screen", label: "Screen Fleet", icon: Tv },
    { id: "workspaces", label: "Workspaces", icon: Folder },
    { id: "repositories", label: "Repositories", icon: GitBranch },
    { id: "integrations", label: "Integrations", icon: Cpu },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside
      style={{
        width: 240,
        minWidth: 240,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "rgba(244, 245, 247, 0.96)",
        borderRight: "1px solid #eceff4",
        userSelect: "none",
        backdropFilter: "blur(10px)",
      }}
    >
      <div style={{ padding: "18px 16px 0" }}>
        <div
          style={{
            display: "flex",
            gap: 10,
            padding: "0 8px",
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#ff5f56",
            }}
          />
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#ffbd2e",
            }}
          />
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#27c93f",
            }}
          />
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {items.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  minHeight: 38,
                  padding: "0 12px",
                  border: "none",
                  borderRadius: 12,
                  background: active ? "#e2e6ec" : "transparent",
                  color: active ? "#3a475b" : "#66758f",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: active ? 600 : 500,
                  transition: "all 160ms ease",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <Icon
                    style={{
                      width: 17,
                      height: 17,
                      color: active ? "#59667a" : "#98a3b6",
                    }}
                  />
                  <span>{item.label}</span>
                </span>

                {item.badge ? (
                  <span
                    style={{
                      padding: "2px 8px",
                      borderRadius: 999,
                      fontSize: 10,
                      fontWeight: 600,
                      background: active ? "#d8dee7" : "#edf1f6",
                      color: active ? "#59667a" : "#738198",
                    }}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      <div style={{ padding: 16 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 8px",
            borderRadius: 12,
            cursor: "pointer",
          }}
        >
          <div style={{ position: "relative" }}>
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="Alex Morgan"
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                objectFit: "cover",
                border: "1px solid #e3e8ef",
              }}
            />
            <span
              style={{
                position: "absolute",
                right: 0,
                bottom: 0,
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#16a34a",
                border: "2px solid #ffffff",
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>
              Alex Morgan
            </span>
            <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>
              Admin
            </span>
          </div>
          <ChevronDown
            style={{
              width: 14,
              height: 14,
              marginLeft: "auto",
              color: "#94a3b8",
            }}
          />
        </div>
      </div>
    </aside>
  );
}
