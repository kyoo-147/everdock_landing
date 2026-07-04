/* eslint-disable @next/next/no-img-element */
"use client";

import { type FormEvent, type MouseEvent, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell,
  Bot,
  CheckSquare,
  ChevronDown,
  Cpu,
  Folder,
  GitBranch,
  Layers,
  Plus,
  Search,
  Settings,
  Tv,
  X,
  Zap,
} from "lucide-react";
import styles from "./dashboard-preview.module.css";
import Sidebar from "../agent-sessions-dashboard/Sidebar";
import SessionsList from "../agent-sessions-dashboard/SessionsList";
import SessionDetails from "../agent-sessions-dashboard/SessionDetails";
import { INITIAL_SESSIONS } from "../agent-sessions-dashboard/data/sessions";
import type { Session } from "../agent-sessions-dashboard/types";

type DashboardPreviewProps = {
  mode?: "embedded" | "standalone";
};

export function DashboardPreview({
  mode = "embedded",
}: DashboardPreviewProps) {
  const [activeTab, setActiveTab] = useState("sessions");
  const [sessions, setSessions] = useState<Session[]>(INITIAL_SESSIONS);
  const [selectedSessionId, setSelectedSessionId] = useState("sess_1");
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSessionName, setNewSessionName] = useState("");
  const [newSessionModel, setNewSessionModel] = useState<
    "codex" | "claude" | "antigravity" | "gemini" | "agy" | "mcp"
  >("gemini");
  const [newSessionWorkspace, setNewSessionWorkspace] = useState("");
  const [newSessionBranch, setNewSessionBranch] = useState("");

  const selectedSession =
    sessions.find((session) => session.id === selectedSessionId) ?? null;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSessions((prev) =>
        prev.map((session, index) => {
          if (session.status !== "Running") {
            return session;
          }

          const cpuDelta = (index % 3) - 1;
          const memoryDelta = index % 2 === 0 ? 1 : 0;
          const networkDelta = (index % 5) - 2;
          const nextSparkline = [
            ...session.sparklineData.slice(1),
            Math.max(
              12,
              Math.min(
                96,
                session.sparklineData[session.sparklineData.length - 1] +
                  cpuDelta +
                  (Math.random() > 0.55 ? 4 : -2),
              ),
            ),
          ];

          return {
            ...session,
            runtimeSeconds: session.runtimeSeconds + 12,
            resourceUsage: {
              cpu: Math.max(8, Math.min(96, session.resourceUsage.cpu + cpuDelta)),
              memory: Math.max(
                14,
                Math.min(94, session.resourceUsage.memory + memoryDelta),
              ),
              gpu: Math.max(0, Math.min(99, session.resourceUsage.gpu + (index % 2))),
              network: Math.max(
                4,
                Math.min(220, session.resourceUsage.network + networkDelta),
              ),
            },
            sparklineData: nextSparkline,
          };
        }),
      );
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  function handleToggleStatus(id: string, event: MouseEvent) {
    event.stopPropagation();

    setSessions((prev) =>
      prev.map((session) => {
        if (session.id !== id) {
          return session;
        }

        let newStatus: Session["status"] = "Running";
        if (session.status === "Running") {
          newStatus = "Stopped";
        } else if (session.status === "Needs Approval") {
          newStatus = "Running";
        }

        return {
          ...session,
          status: newStatus,
          liveTerminal: [
            ...session.liveTerminal,
            newStatus === "Stopped"
              ? "Session stopped manually."
              : "Session resumed and attached successfully.",
            "$ _",
          ],
        };
      }),
    );
  }

  function handleCreateSession(event: FormEvent) {
    event.preventDefault();
    if (!newSessionName.trim() || !newSessionWorkspace.trim()) {
      return;
    }

    const newId = `sess_${Date.now()}`;
    const startedAt = new Date();
    const newSession: Session = {
      id: newId,
      name: newSessionName,
      iconType: newSessionModel,
      workspace: newSessionWorkspace.toLowerCase().replace(/\s+/g, "-"),
      branch: newSessionBranch
        ? newSessionBranch.toLowerCase().replace(/\s+/g, "-")
        : null,
      status: "Running",
      runtime: "0m",
      runtimeSeconds: 0,
      tokens: "0K",
      tokensNum: 0,
      compute: "0.00",
      computeNum: 0,
      sparklineData: [16, 22, 20, 28, 24, 32, 36, 40, 46, 50],
      sessionId: `sess_${Math.random().toString(36).slice(2, 10)}`,
      startedTime: `Today, ${startedAt.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}`,
      liveTerminal: [
        "$ pnpm init",
        `Initializing ${newSessionName} workspace...`,
        "Mounted /workspace",
        "Connected agent runtime",
        "$ _",
      ],
      resourceUsage: {
        cpu: 12,
        memory: 28,
        gpu: 0,
        network: 6,
      },
      recentActions: [
        {
          id: `${newId}-action-1`,
          type: "open",
          message: "initialized session container",
          time: "Just now",
        },
      ],
      timeline: [
        {
          id: `${newId}-timeline-1`,
          time: startedAt.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          title: "Session started",
          description: `${newSessionName} initialized`,
          type: "start",
        },
      ],
    };

    setSessions((prev) => [newSession, ...prev]);
    setSelectedSessionId(newId);
    setActiveTab("sessions");
    setStatusFilter("All");
    setIsModalOpen(false);
    setNewSessionName("");
    setNewSessionWorkspace("");
    setNewSessionBranch("");
  }

  const DASH_W = 1440;
  const DASH_H = 860;
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const recalcScale = useCallback(() => {
    if (frameRef.current) {
      const w = frameRef.current.offsetWidth;
      setScale(Math.min(w / DASH_W, 1));
    }
  }, []);

  useEffect(() => {
    recalcScale();
    const ro = new ResizeObserver(recalcScale);
    if (frameRef.current) ro.observe(frameRef.current);
    return () => ro.disconnect();
  }, [recalcScale]);

  function handleFrameMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 2.2,
      rotateY: (px - 0.5) * 2.8,
    });
  }

  function handleFrameMouseLeave() {
    setTilt({ rotateX: 0, rotateY: 0 });
  }

  return (
    <>
      <div
        className={
          mode === "embedded" ? styles.embeddedShell : styles.standaloneShell
        }
      >
        <motion.div
          className={styles.frame}
          ref={frameRef}
          initial={{ opacity: 0, y: 36, scale: 0.965 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handleFrameMouseMove}
          onMouseLeave={handleFrameMouseLeave}
        >
          <div className={styles.frameGlow} aria-hidden="true" />
          <div
            className={styles.tiltLayer}
            style={{
              transform: `perspective(1800px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              boxShadow:
                tilt.rotateX !== 0 || tilt.rotateY !== 0
                  ? "0 24px 48px rgba(15, 23, 42, 0.10)"
                  : "0 18px 40px rgba(15, 23, 42, 0.06)",
            }}
          >
            <div
              className={styles.frameInner}
              style={{ height: DASH_H * scale }}
            >
              <div
                className={styles.dashboardScale}
                style={{ transform: `scale(${scale})` }}
              >
            <div className={styles.dashRoot}>
              <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

              <div className={styles.mainArea}>
                <header className={styles.toolbar}>
                  <div className="relative w-[27rem] max-w-full sm:w-[30rem]">
                    <Search className="absolute left-4 top-1/2 h-[14px] w-[14px] -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search sessions, agents, workspaces..."
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      className="h-[38px] w-full rounded-[12px] border border-slate-200/90 bg-[#f8f9fc] py-0 pl-10 pr-[3.7rem] text-[12px] font-medium leading-[38px] text-slate-600 outline-none transition-all placeholder:text-slate-400 hover:bg-[#f5f7fa] focus:bg-white focus:ring-1 focus:ring-slate-300/80"
                    />
                    <span className="absolute right-3 top-1/2 flex h-5 min-w-[2.9rem] -translate-y-1/2 items-center justify-center rounded-md border border-slate-200 bg-white px-1.5 font-mono text-[0px] leading-none text-transparent shadow-sm">
                      ⌘ K
                      <span className="absolute inset-0 flex items-center justify-center whitespace-nowrap text-[9px] font-semibold tracking-[0.04em] text-slate-400">
                        Ctrl K
                      </span>
                    </span>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4">
                    <button className="flex items-center gap-2 rounded-[10px] border border-slate-100 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-700 transition-all hover:bg-slate-50">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-100 font-black text-[11px] text-blue-700">
                        A
                      </span>
                      <span className="hidden sm:inline">Acme Team</span>
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                    </button>

                    <button className="relative flex h-8 w-8 items-center justify-center rounded-[10px] border border-slate-100 bg-white text-slate-400 transition-all hover:border-slate-200 hover:bg-slate-50 hover:text-slate-600">
                      <Bell className="h-[15px] w-[15px]" />
                      <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-blue-500 ring-2 ring-white" />
                    </button>

                    <div className="relative cursor-pointer">
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        alt="Alex Morgan"
                        className="h-8 w-8 rounded-full border border-slate-200 object-cover transition-all hover:border-slate-300"
                      />
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                    </div>

                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="flex items-center gap-1.5 rounded-[10px] bg-[#111827] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition-all hover:bg-slate-800"
                    >
                      <Plus className="h-[14px] w-[14px]" />
                      <span className="hidden sm:inline">New Session</span>
                    </button>
                  </div>
                </header>

                <div className={styles.contentArea}>
                  {activeTab === "sessions" ? (
                    <>
                      <SessionsList
                        sessions={sessions}
                        selectedSessionId={selectedSessionId}
                        onSelectSession={setSelectedSessionId}
                        onToggleStatus={handleToggleStatus}
                        statusFilter={statusFilter}
                        setStatusFilter={setStatusFilter}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                      />
                      <SessionDetails
                        session={selectedSession}
                        onClose={() => setSelectedSessionId("")}
                        onToggleStatus={handleToggleStatus}
                      />
                    </>
                  ) : (
                    <div className="flex flex-1 flex-col items-center justify-center bg-slate-50/30 p-12 text-center select-none">
                      <div className="mb-4 rounded-full bg-blue-50 p-4 text-blue-600">
                        {activeTab === "control" && (
                          <Layers className="h-10 w-10 stroke-[1.5]" />
                        )}
                        {activeTab === "agents" && (
                          <Bot className="h-10 w-10 stroke-[1.5]" />
                        )}
                        {activeTab === "tasks" && (
                          <CheckSquare className="h-10 w-10 stroke-[1.5]" />
                        )}
                        {activeTab === "screen" && (
                          <Tv className="h-10 w-10 stroke-[1.5]" />
                        )}
                        {activeTab === "workspaces" && (
                          <Folder className="h-10 w-10 stroke-[1.5]" />
                        )}
                        {activeTab === "repositories" && (
                          <GitBranch className="h-10 w-10 stroke-[1.5]" />
                        )}
                        {activeTab === "integrations" && (
                          <Cpu className="h-10 w-10 stroke-[1.5]" />
                        )}
                        {activeTab === "settings" && (
                          <Settings className="h-10 w-10 stroke-[1.5]" />
                        )}
                      </div>
                      <h2 className="text-xl font-extrabold capitalize tracking-tight text-slate-800">
                        {activeTab.replace("-", " ")}
                      </h2>
                      <p className="mt-2 max-w-md text-sm font-medium text-slate-400">
                        Secondary module preview. Keep using real session board as
                        primary product story.
                      </p>
                      <button
                        onClick={() => setActiveTab("sessions")}
                        className="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow transition-all hover:bg-blue-700"
                      >
                        Return to live sessions
                      </button>
                    </div>
                  )}
	                </div>
	              </div>
	            </div>
	              </div>
	            </div>
	          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isModalOpen ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-[6px]"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 18 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 text-left shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-800">
                  <Plus className="h-5 w-5 text-blue-500" />
                  Launch New Session
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleCreateSession} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500">
                    Session/Agent Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gemini Ultra"
                    value={newSessionName}
                    onChange={(event) => setNewSessionName(event.target.value)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500/35"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500">
                    Model Framework
                  </label>
                  <select
                    value={newSessionModel}
                    onChange={(event) =>
                      setNewSessionModel(
                        event.target.value as
                          | "codex"
                          | "claude"
                          | "antigravity"
                          | "gemini"
                          | "agy"
                          | "mcp",
                      )
                    }
                    className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500/35"
                  >
                    <option value="gemini">Gemini API Framework</option>
                    <option value="codex">Codex Engine</option>
                    <option value="claude">Claude Code Framework</option>
                    <option value="antigravity">Antigravity Engine</option>
                    <option value="mcp">Custom MCP Runtime</option>
                    <option value="agy">Agy Core</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500">
                    Workspace
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ecommerce-app"
                    value={newSessionWorkspace}
                    onChange={(event) =>
                      setNewSessionWorkspace(event.target.value)
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500/35"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500">
                    Branch (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. feature/checkout"
                    value={newSessionBranch}
                    onChange={(event) =>
                      setNewSessionBranch(event.target.value)
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500/35"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-1 rounded-lg bg-[#0f172a] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-slate-800"
                  >
                    <Zap className="h-3.5 w-3.5 fill-white stroke-none" />
                    <span>Launch Session</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
