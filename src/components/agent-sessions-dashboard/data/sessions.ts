import { Session } from '../types';

export const INITIAL_SESSIONS: Session[] = [
  {
    id: 'sess_1',
    name: 'Codex',
    iconType: 'codex',
    workspace: 'oneclick-crm',
    branch: 'main',
    status: 'Running',
    runtime: '2h 14m',
    runtimeSeconds: 8072,
    tokens: '128.4K',
    tokensNum: 128400,
    compute: '0.68',
    computeNum: 0.68,
    sparklineData: [40, 60, 45, 75, 55, 80, 65, 85, 70, 95],
    sessionId: 'sess_7f3a9b1e',
    startedTime: 'Today, 11:42 AM',
    liveTerminal: [
      '$ pnpm build',
      '> oneclick-crm@ build /workspace',
      '> turbo run build',
      '• Packages in scope: @crm/web, @crm/api, @crm/db',
      '• Running build in 3 packages',
      '@crm/db:build: cache hit, replaying logs 8a1d9c3f',
      '@crm/api:build: ✓ Done in 4.2s',
      '@crm/web:build: ✓ Done in 6.1s',
      '',
      '✓ Build completed in 10.6s',
      '$ _'
    ],
    resourceUsage: {
      cpu: 28,
      memory: 52,
      gpu: 9,
      network: 32
    },
    linkedTask: {
      id: '#128',
      title: 'Code review for checkout flow',
      assignedTo: 'Alex Morgan',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      status: 'In Progress',
      startedTime: 'Started 4m ago'
    },
    recentActions: [
      {
        id: 'act_1_1',
        type: 'commit',
        message: 'pushed 2 commits',
        meta: 'a1b2c3d',
        time: '4m ago'
      },
      {
        id: 'act_1_2',
        type: 'build',
        message: 'ran pnpm build',
        meta: '',
        time: '6m ago'
      },
      {
        id: 'act_1_3',
        type: 'update',
        message: 'updated checkout.ts',
        meta: '',
        time: '8m ago'
      },
      {
        id: 'act_1_4',
        type: 'open',
        message: 'opened src/cart/total.ts',
        meta: '',
        time: '12m ago'
      },
      {
        id: 'act_1_5',
        type: 'test',
        message: 'ran pnpm test',
        meta: '',
        time: '18m ago'
      }
    ],
    timeline: [
      {
        id: 'tl_1_1',
        time: '11:42 AM',
        title: 'Session started',
        description: 'Codex agent initialized',
        type: 'start'
      },
      {
        id: 'tl_1_2',
        time: '11:43 AM',
        title: 'Workspace connected',
        description: 'oneclick-crm (main)',
        type: 'connect'
      },
      {
        id: 'tl_1_3',
        time: '11:44 AM',
        title: 'Task linked',
        description: 'Code review for checkout flow',
        type: 'link'
      },
      {
        id: 'tl_1_4',
        time: '11:47 AM',
        title: 'Build started',
        description: 'pnpm build',
        type: 'build'
      },
      {
        id: 'tl_1_5',
        time: '11:53 AM',
        title: 'Tests started',
        description: 'pnpm test',
        type: 'test'
      },
      {
        id: 'tl_1_6',
        time: '11:56 AM',
        title: 'Lint warnings detected',
        description: '3 warnings in checkout.ts',
        type: 'warning'
      }
    ]
  },
  {
    id: 'sess_2',
    name: 'Claude Code',
    iconType: 'claude',
    workspace: 'ecommerce-app',
    branch: 'feature/checkout-v2',
    status: 'Running',
    runtime: '1h 47m',
    runtimeSeconds: 6420,
    tokens: '96.7K',
    tokensNum: 96700,
    compute: '0.42',
    computeNum: 0.42,
    sparklineData: [50, 45, 60, 50, 70, 55, 75, 65, 80, 85],
    sessionId: 'sess_bc3482de',
    startedTime: 'Today, 12:09 PM',
    liveTerminal: [
      '$ claude-code review',
      '🔍 Analyzing checkout flow changes...',
      '• Found potential memory leak in payment-button.tsx',
      '• Suggesting optimal useEffect dependency fixes...',
      '🛠️ Applied patch to payment-button.tsx',
      '',
      '$ pnpm test',
      '✓ All 12 unit tests passed successfully.',
      '$ _'
    ],
    resourceUsage: {
      cpu: 45,
      memory: 64,
      gpu: 21,
      network: 120
    },
    linkedTask: {
      id: '#134',
      title: 'Fix payment button memory leak',
      assignedTo: 'Alex Morgan',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      status: 'In Progress',
      startedTime: 'Started 15m ago'
    },
    recentActions: [
      {
        id: 'act_2_1',
        type: 'build',
        message: 'ran claude-code review',
        meta: '',
        time: '5m ago'
      },
      {
        id: 'act_2_2',
        type: 'update',
        message: 'updated payment-button.tsx',
        meta: '',
        time: '7m ago'
      },
      {
        id: 'act_2_3',
        type: 'test',
        message: 'ran pnpm test',
        meta: '',
        time: '10m ago'
      }
    ],
    timeline: [
      {
        id: 'tl_2_1',
        time: '12:09 PM',
        title: 'Session started',
        description: 'Claude Code agent initialized',
        type: 'start'
      },
      {
        id: 'tl_2_2',
        time: '12:10 PM',
        title: 'Workspace connected',
        description: 'ecommerce-app (feature/checkout-v2)',
        type: 'connect'
      },
      {
        id: 'tl_2_3',
        time: '12:15 PM',
        title: 'Task linked',
        description: 'Fix payment button memory leak',
        type: 'link'
      },
      {
        id: 'tl_2_4',
        time: '12:20 PM',
        title: 'Tests started',
        description: 'pnpm test',
        type: 'test'
      }
    ]
  },
  {
    id: 'sess_3',
    name: 'Antigravity',
    iconType: 'antigravity',
    workspace: 'marketing-site',
    branch: 'main',
    status: 'Running',
    runtime: '1h 22m',
    runtimeSeconds: 4920,
    tokens: '74.3K',
    tokensNum: 74300,
    compute: '0.31',
    computeNum: 0.31,
    sparklineData: [30, 40, 35, 55, 45, 60, 50, 70, 60, 75],
    sessionId: 'sess_f28b4912',
    startedTime: 'Today, 12:34 PM',
    liveTerminal: [
      '$ antigravity generate page info',
      '✨ Designing beautiful modern page framework...',
      '• Loading standard animations from motion/react',
      '• Generating Tailwind container layouts...',
      '✓ Landing page generation complete in 4.8s',
      '$ _'
    ],
    resourceUsage: {
      cpu: 18,
      memory: 40,
      gpu: 5,
      network: 48
    },
    linkedTask: {
      id: '#112',
      title: 'Generate marketing landing page',
      assignedTo: 'Alex Morgan',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      status: 'In Progress',
      startedTime: 'Started 22m ago'
    },
    recentActions: [
      {
        id: 'act_3_1',
        type: 'open',
        message: 'created src/pages/info.tsx',
        meta: '',
        time: '12m ago'
      },
      {
        id: 'act_3_2',
        type: 'update',
        message: 'modified routing configs',
        meta: '',
        time: '15m ago'
      }
    ],
    timeline: [
      {
        id: 'tl_3_1',
        time: '12:34 PM',
        title: 'Session started',
        description: 'Antigravity agent initialized',
        type: 'start'
      },
      {
        id: 'tl_3_2',
        time: '12:35 PM',
        title: 'Workspace connected',
        description: 'marketing-site (main)',
        type: 'connect'
      },
      {
        id: 'tl_3_3',
        time: '12:40 PM',
        title: 'Task linked',
        description: 'Generate marketing landing page',
        type: 'link'
      }
    ]
  },
  {
    id: 'sess_4',
    name: 'Gemini CLI',
    iconType: 'gemini',
    workspace: 'oneclick-crm',
    branch: 'refactor/db-layer',
    status: 'Running',
    runtime: '55m',
    runtimeSeconds: 3300,
    tokens: '61.2K',
    tokensNum: 61200,
    compute: '0.27',
    computeNum: 0.27,
    sparklineData: [60, 50, 65, 55, 75, 70, 85, 80, 90, 85],
    sessionId: 'sess_g2c89f3e',
    startedTime: 'Today, 01:01 PM',
    liveTerminal: [
      '$ gemini migrate-schema',
      '🤖 Accessing schema configurations...',
      '• Generating Drizzle database migrations...',
      '• Injecting new relations into tables...',
      '✓ Migration file 0004_add_user_roles.sql created successfully.',
      '✓ Applied schema updates on Postgres database.',
      '$ _'
    ],
    resourceUsage: {
      cpu: 34,
      memory: 48,
      gpu: 14,
      network: 15
    },
    linkedTask: {
      id: '#104',
      title: 'Migrate Postgres tables & schemas',
      assignedTo: 'Alex Morgan',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      status: 'In Progress',
      startedTime: 'Started 30m ago'
    },
    recentActions: [
      {
        id: 'act_4_1',
        type: 'update',
        message: 'updated schema.ts',
        meta: '',
        time: '6m ago'
      },
      {
        id: 'act_4_2',
        type: 'commit',
        message: 'pushed schema migration',
        meta: 'c8f3e2a',
        time: '10m ago'
      }
    ],
    timeline: [
      {
        id: 'tl_4_1',
        time: '01:01 PM',
        title: 'Session started',
        description: 'Gemini CLI agent initialized',
        type: 'start'
      },
      {
        id: 'tl_4_2',
        time: '01:02 PM',
        title: 'Workspace connected',
        description: 'oneclick-crm (refactor/db-layer)',
        type: 'connect'
      }
    ]
  },
  {
    id: 'sess_5',
    name: 'Agy',
    iconType: 'agy',
    workspace: 'oneclick-crm',
    branch: 'chore/update-deps',
    status: 'Idle',
    runtime: '18m',
    runtimeSeconds: 1080,
    tokens: '8.2K',
    tokensNum: 8200,
    compute: '0.05',
    computeNum: 0.05,
    sparklineData: [10, 15, 12, 18, 14, 16, 20, 18, 15, 12],
    sessionId: 'sess_a5f2e8d1',
    startedTime: 'Today, 01:38 PM',
    liveTerminal: [
      '$ npm update --save',
      '• Checked 1,240 packages...',
      '• No outdated major dependencies found.',
      '☕ Agy is currently idle, waiting for commands...',
      '$ _'
    ],
    resourceUsage: {
      cpu: 1,
      memory: 24,
      gpu: 0,
      network: 0
    },
    linkedTask: {
      id: '#099',
      title: 'Update major dependencies',
      assignedTo: 'Alex Morgan',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      status: 'Completed',
      startedTime: 'Completed 12m ago'
    },
    recentActions: [
      {
        id: 'act_5_1',
        type: 'update',
        message: 'updated package.json',
        meta: '',
        time: '15m ago'
      }
    ],
    timeline: [
      {
        id: 'tl_5_1',
        time: '01:38 PM',
        title: 'Session started',
        description: 'Agy agent initialized',
        type: 'start'
      }
    ]
  },
  {
    id: 'sess_6',
    name: 'Custom MCP',
    iconType: 'mcp',
    workspace: 'data-pipeline',
    branch: 'main',
    status: 'Running',
    runtime: '42m',
    runtimeSeconds: 2520,
    tokens: '32.1K',
    tokensNum: 32100,
    compute: '0.19',
    computeNum: 0.19,
    sparklineData: [25, 30, 45, 35, 55, 48, 60, 52, 65, 70],
    sessionId: 'sess_m98c21a4',
    startedTime: 'Today, 01:14 PM',
    liveTerminal: [
      '$ mcp-server start --port 8080',
      '🔌 Initializing Model Context Protocol server...',
      '• Loaded tool: query_postgres_db',
      '• Loaded tool: search_vector_store',
      '🚀 MCP Server successfully listening on port 8080.',
      '$ _'
    ],
    resourceUsage: {
      cpu: 12,
      memory: 38,
      gpu: 2,
      network: 8
    },
    linkedTask: {
      id: '#121',
      title: 'Spin up dynamic MCP microservices',
      assignedTo: 'Alex Morgan',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      status: 'In Progress',
      startedTime: 'Started 40m ago'
    },
    recentActions: [
      {
        id: 'act_6_1',
        type: 'build',
        message: 'launched mcp port mapping',
        meta: '',
        time: '28m ago'
      }
    ],
    timeline: [
      {
        id: 'tl_6_1',
        time: '01:14 PM',
        title: 'Session started',
        description: 'Custom MCP microservice container loaded',
        type: 'start'
      }
    ]
  },
  {
    id: 'sess_7',
    name: 'Refactor Module',
    iconType: 'refactor',
    workspace: 'legacy-api',
    branch: 'main',
    status: 'Stopped',
    runtime: '-',
    runtimeSeconds: 0,
    tokens: '-',
    tokensNum: 0,
    compute: '-',
    computeNum: 0,
    sparklineData: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    sessionId: 'sess_r52e18d4',
    startedTime: 'Yesterday, 04:30 PM',
    liveTerminal: [
      '🔴 Session stopped.',
      'Use the Play button on the session card or detail pane to restart this agent.',
      '$ _'
    ],
    resourceUsage: {
      cpu: 0,
      memory: 0,
      gpu: 0,
      network: 0
    },
    recentActions: [],
    timeline: [
      {
        id: 'tl_7_1',
        time: '04:30 PM',
        title: 'Session Stopped',
        description: 'Manual stop triggered by Alex Morgan',
        type: 'info'
      }
    ]
  },
  {
    id: 'sess_8',
    name: 'E2E Tests',
    iconType: 'e2e',
    workspace: 'testing-suite',
    branch: 'feature/e2e',
    status: 'Needs Approval',
    runtime: '-',
    runtimeSeconds: 0,
    tokens: '-',
    tokensNum: 0,
    compute: '-',
    computeNum: 0,
    sparklineData: [40, 30, 20, 10, 5, 0, 0, 0, 0, 0],
    sessionId: 'sess_e98c7d3a',
    startedTime: 'Today, 02:00 PM',
    liveTerminal: [
      '⚠️ Approval Required.',
      'Agent wishes to execute clean shell scripts: `pnpm dlx playwright install`.',
      'Please grant permission to proceed.',
      '$ _'
    ],
    resourceUsage: {
      cpu: 0,
      memory: 0,
      gpu: 0,
      network: 0
    },
    recentActions: [
      {
        id: 'act_8_1',
        type: 'test',
        message: 'initialized playwright tests',
        meta: '',
        time: '25m ago'
      }
    ],
    timeline: [
      {
        id: 'tl_8_1',
        time: '02:00 PM',
        title: 'Approval Required',
        description: 'Playwright browser installs requested',
        type: 'warning'
      }
    ]
  }
];
