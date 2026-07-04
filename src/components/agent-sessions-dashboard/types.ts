export interface Session {
  id: string;
  name: string;
  iconType: 'codex' | 'claude' | 'antigravity' | 'gemini' | 'agy' | 'mcp' | 'refactor' | 'e2e';
  workspace: string;
  branch: string | null;
  status: 'Running' | 'Idle' | 'Stopped' | 'Needs Approval';
  runtime: string;
  runtimeSeconds: number;
  tokens: string;
  tokensNum: number;
  compute: string;
  computeNum: number;
  sparklineData: number[];
  sessionId: string;
  startedTime: string;
  liveTerminal: string[];
  resourceUsage: {
    cpu: number;
    memory: number;
    gpu: number;
    network: number; // in Mbps
  };
  linkedTask?: {
    id: string;
    title: string;
    assignedTo: string;
    avatarUrl: string;
    status: 'In Progress' | 'Completed' | 'Pending';
    startedTime: string;
  };
  recentActions: {
    id: string;
    type: 'commit' | 'build' | 'update' | 'open' | 'test';
    message: string;
    meta?: string;
    time: string;
  }[];
  timeline: {
    id: string;
    time: string;
    title: string;
    description: string;
    type?: 'start' | 'connect' | 'link' | 'build' | 'test' | 'warning' | 'info';
  }[];
}
