import React, { useState, useMemo, useEffect } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  AlertCircle,
  HelpCircle,
  ArrowUp,
  ArrowRight,
  ArrowDown,
  Plus,
  Search,
  MoreHorizontal,
  LayoutList,
  Kanban,
  Calendar as CalendarIcon,
  Trash2,
  Edit3,
  X,
  Check,
  Sun,
  Moon,
  Layers,
  CheckSquare,
  MessageSquare,
  Send,
  LayoutDashboard,
  FolderKanban,
  Users,
  BarChart3,
  Settings,
  Bell,
  Command,
  PanelLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Target,
  Mail,
  Shield,
  Sliders,
  ExternalLink,
  Filter
} from 'lucide-react';

// --- MOCK DATA & CONSTANTS ---

const STATUS_CONFIG = {
  backlog: {
    label: 'Backlog',
    icon: HelpCircle,
    color: 'text-zinc-500 dark:text-zinc-400',
    dot: 'bg-zinc-400',
    badge: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700',
  },
  todo: {
    label: 'Todo',
    icon: Circle,
    color: 'text-blue-500',
    dot: 'bg-blue-500',
    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  },
  'in-progress': {
    label: 'In Progress',
    icon: Clock,
    color: 'text-amber-500',
    dot: 'bg-amber-500',
    badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  },
  done: {
    label: 'Done',
    icon: CheckCircle2,
    color: 'text-emerald-500',
    dot: 'bg-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  },
  canceled: {
    label: 'Canceled',
    icon: AlertCircle,
    color: 'text-rose-500',
    dot: 'bg-rose-500',
    badge: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 border-rose-200 dark:border-rose-800',
  },
};

const PRIORITY_CONFIG = {
  low: {
    label: 'Low',
    icon: ArrowDown,
    color: 'text-zinc-500',
  },
  medium: {
    label: 'Medium',
    icon: ArrowRight,
    color: 'text-amber-500',
  },
  high: {
    label: 'High',
    icon: ArrowUp,
    color: 'text-rose-500',
  },
};

const LABEL_CONFIG = {
  bug: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
  feature: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
  documentation: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  design: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
};

const TEAM_MEMBERS = [
  { id: 'u1', name: 'Aarav Sharma', email: 'aarav@acme.io', role: 'Frontend Lead', department: 'Engineering', status: 'Online', initials: 'AS', bg: 'bg-indigo-600' },
  { id: 'u2', name: 'Maya Gurung', email: 'maya@acme.io', role: 'Product Designer', department: 'Design', status: 'Online', initials: 'MG', bg: 'bg-emerald-600' },
  { id: 'u3', name: 'Rohan Thapa', email: 'rohan@acme.io', role: 'Backend Engineer', department: 'Engineering', status: 'In Meeting', initials: 'RT', bg: 'bg-amber-600' },
  { id: 'u4', name: 'Sita Rai', email: 'sita@acme.io', role: 'QA Engineer', department: 'Quality', status: 'Offline', initials: 'SR', bg: 'bg-rose-600' },
];

const INITIAL_PROJECTS = [
  {
    id: 'PRJ-01',
    name: 'Core Platform v2.0',
    description: 'Next-generation cloud architecture, edge caching, and unified API gateway.',
    status: 'Active',
    progress: 68,
    dueDate: 'Dec 28, 2026',
    lead: TEAM_MEMBERS[0],
    members: [TEAM_MEMBERS[0], TEAM_MEMBERS[2], TEAM_MEMBERS[3]],
    color: 'bg-indigo-500',
  },
  {
    id: 'PRJ-02',
    name: 'Design System & UI Kit',
    description: 'Accessible component tokens, dark mode parity, and Figma sync automation.',
    status: 'Active',
    progress: 85,
    dueDate: 'Dec 15, 2026',
    lead: TEAM_MEMBERS[1],
    members: [TEAM_MEMBERS[1], TEAM_MEMBERS[0]],
    color: 'bg-purple-500',
  },
  {
    id: 'PRJ-03',
    name: 'Mobile App Companion',
    description: 'iOS and Android push notification engine and offline task synchronization.',
    status: 'Planning',
    progress: 30,
    dueDate: 'Jan 20, 2027',
    lead: TEAM_MEMBERS[2],
    members: [TEAM_MEMBERS[2], TEAM_MEMBERS[1], TEAM_MEMBERS[3]],
    color: 'bg-emerald-500',
  },
];

const INITIAL_TASKS = [
  {
    id: 'TASK-8782',
    projectId: 'PRJ-02',
    title: "Optimize asset compression pipeline for high-DPI Retina graphics",
    description: 'We need to optimize the asset pipeline and ensure that our compression algorithms do not degrade SVG or high-DPI raster graphics.',
    status: 'in-progress',
    label: 'documentation',
    priority: 'medium',
    assignee: TEAM_MEMBERS[0],
    dueDate: '2026-12-10',
    subtasks: [
      { id: 's1', title: 'Audit current Vite compression config', completed: true },
      { id: 's2', title: 'Benchmark Brotli vs Gzip on production bundles', completed: false },
    ],
    comments: [
      { id: 'c1', author: TEAM_MEMBERS[1], text: 'Make sure the icons stay crisp on Retina screens.', time: '2 hours ago' },
    ],
  },
  {
    id: 'TASK-7878',
    projectId: 'PRJ-01',
    title: 'Investigate WebSocket feed memory leaks during high-frequency bursts',
    description: 'Investigate memory leaks occurring during real-time WebSocket feed ingestion on high-frequency updates.',
    status: 'backlog',
    label: 'documentation',
    priority: 'medium',
    assignee: TEAM_MEMBERS[2],
    dueDate: '2026-12-14',
    subtasks: [],
    comments: [],
  },
  {
    id: 'TASK-7839',
    projectId: 'PRJ-01',
    title: 'Hotfix rate-limiting middleware dropping legitimate API requests',
    description: 'Critical hotfix required for rate-limiting middleware dropping legitimate API requests under burst traffic.',
    status: 'todo',
    label: 'bug',
    priority: 'high',
    assignee: TEAM_MEMBERS[2],
    dueDate: '2026-12-06',
    subtasks: [
      { id: 's3', title: 'Reproduce 429 errors in staging', completed: true },
      { id: 's4', title: 'Adjust token bucket refill rate', completed: true },
      { id: 's5', title: 'Deploy patch to edge workers', completed: false },
    ],
    comments: [
      { id: 'c2', author: TEAM_MEMBERS[3], text: 'Verified reproduction steps in staging logs.', time: '5 hours ago' },
    ],
  },
  {
    id: 'TASK-5562',
    projectId: 'PRJ-01',
    title: 'Implement fallback S3 bucket routing for degraded CDN nodes',
    description: 'Implement fallback S3 bucket routing when primary CDN node experiences degraded latency.',
    status: 'backlog',
    label: 'feature',
    priority: 'medium',
    assignee: TEAM_MEMBERS[0],
    dueDate: '2026-12-18',
    subtasks: [],
    comments: [],
  },
  {
    id: 'TASK-8686',
    projectId: 'PRJ-01',
    title: "Upgrade TLS certificates and enforce strict HSTS headers",
    description: 'Upgrade TLS certificates and enforce strict HSTS headers across all customer-facing subdomains.',
    status: 'canceled',
    label: 'feature',
    priority: 'medium',
    assignee: TEAM_MEMBERS[3],
    dueDate: '2026-12-01',
    subtasks: [],
    comments: [],
  },
  {
    id: 'TASK-1280',
    projectId: 'PRJ-02',
    title: 'Redesign workspace settings modal with accessible form controls',
    description: 'Redesign the workspace settings modal using shadcn/ui tabs, switches, and accessible form controls.',
    status: 'done',
    label: 'design',
    priority: 'high',
    assignee: TEAM_MEMBERS[1],
    dueDate: '2026-12-03',
    subtasks: [
      { id: 's6', title: 'Create Figma component tokens', completed: true },
      { id: 's7', title: 'Implement keyboard navigation', completed: true },
    ],
    comments: [],
  },
  {
    id: 'TASK-7262',
    projectId: 'PRJ-03',
    title: 'Fix UTF-8 character encoding issues in CSV report exports',
    description: 'Fix character encoding issues when exporting CSV reports containing non-Latin Unicode characters.',
    status: 'done',
    label: 'bug',
    priority: 'high',
    assignee: TEAM_MEMBERS[2],
    dueDate: '2026-12-02',
    subtasks: [],
    comments: [],
  },
  {
    id: 'TASK-1138',
    projectId: 'PRJ-03',
    title: "Build automated weekly sprint digest email notifications",
    description: 'Build automated email digest notifications for overdue tasks and weekly sprint summaries.',
    status: 'in-progress',
    label: 'feature',
    priority: 'low',
    assignee: TEAM_MEMBERS[1],
    dueDate: '2026-12-12',
    subtasks: [
      { id: 's8', title: 'Design responsive HTML email template', completed: true },
      { id: 's9', title: 'Hook up cron job scheduler', completed: false },
    ],
    comments: [],
  },
];

// --- SHADCN-STYLE REUSABLE UI PRIMITIVES ---

const Badge = ({ children, className = '' }) => (
  <span
    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors ${className}`}
  >
    {children}
  </span>
);

const Button = ({
  children,
  variant = 'default',
  size = 'default',
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  title,
}) => {
  const base =
    'inline-flex items-center justify-center rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]';

  const variants = {
    default:
      'bg-zinc-900 text-zinc-50 shadow-sm hover:bg-zinc-900/90 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90',
    outline:
      'border border-zinc-200 bg-white shadow-xs hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-zinc-50',
    ghost:
      'hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50',
    destructive:
      'bg-rose-600 text-white shadow-xs hover:bg-rose-600/90 dark:bg-rose-700 dark:hover:bg-rose-700/90',
    secondary:
      'bg-zinc-100 text-zinc-900 shadow-xs hover:bg-zinc-100/80 dark:bg-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-800/80',
  };

  const sizes = {
    default: 'h-9 px-4 py-2',
    sm: 'h-8 rounded-md px-3 text-xs',
    lg: 'h-10 rounded-md px-8',
    icon: 'h-8 w-8',
  };

  return (
    <button
      type={type}
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
};

const Avatar = ({ member, size = 'sm' }) => {
  const sizes = {
    xs: 'h-5 w-5 text-[10px]',
    sm: 'h-6 w-6 text-xs',
    md: 'h-8 w-8 text-xs',
    lg: 'h-10 w-10 text-sm',
  };
  return (
    <div
      title={member.name}
      className={`${sizes[size]} ${member.bg} inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white ring-2 ring-white dark:ring-zinc-950`}
    >
      {member.initials}
    </div>
  );
};

// --- MAIN APPLICATION COMPONENT ---

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState('dashboard'); // 'dashboard' | 'tasks' | 'projects' | 'team' | 'analytics' | 'settings'
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Data States
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);

  // Tasks Page States
  const [taskViewMode, setTaskViewMode] = useState('table'); // 'table' | 'board' | 'calendar'
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState([]);
  const [priorityFilter, setPriorityFilter] = useState([]);
  const [projectFilter, setProjectFilter] = useState('all');
  const [selectedTaskIds, setSelectedTaskIds] = useState([]);

  // Drag & Drop State for Kanban
  const [draggedTaskId, setDraggedTaskId] = useState(null);

  // Dropdowns & Popovers
  const [statusMenuOpen, setStatusMenuOpen] = useState(false);
  const [priorityMenuOpen, setPriorityMenuOpen] = useState(false);
  const [activeRowMenu, setActiveRowMenu] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Modals & Drawers
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [commandSearch, setCommandSearch] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [newSubtask, setNewSubtask] = useState('');

  // Toast Notification
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // New Task Form
  const [newTaskForm, setNewTaskForm] = useState({
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    label: 'feature',
    assigneeId: 'u1',
    projectId: 'PRJ-01',
    dueDate: '2026-12-15',
  });

  // Workspace Settings State
  const [workspaceSettings, setWorkspaceSettings] = useState({
    name: 'Acme Workspace',
    slug: 'acme-corp',
    emailDigest: true,
    desktopNotifications: true,
    autoArchiveDone: false,
  });

  // Keyboard shortcut Cmd+K / Ctrl+K for Command Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsCommandOpen(false);
        setSelectedTask(null);
        setIsCreateModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filtered Tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter.length === 0 || statusFilter.includes(task.status);
      const matchesPriority =
        priorityFilter.length === 0 || priorityFilter.includes(task.priority);
      const matchesProject =
        projectFilter === 'all' || task.projectId === projectFilter;
      return matchesSearch && matchesStatus && matchesPriority && matchesProject;
    });
  }, [tasks, searchQuery, statusFilter, priorityFilter, projectFilter]);

  // Metrics Summary
  const metrics = useMemo(() => {
    const total = tasks.length;
    const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
    const completed = tasks.filter((t) => t.status === 'done').length;
    const highPriority = tasks.filter((t) => t.priority === 'high' && t.status !== 'done').length;
    return { total, inProgress, completed, highPriority };
  }, [tasks]);

  // Selection Handlers
  const toggleSelectAll = () => {
    if (selectedTaskIds.length === filteredTasks.length) {
      setSelectedTaskIds([]);
    } else {
      setSelectedTaskIds(filteredTasks.map((t) => t.id));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedTaskIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleFilter = (value, currentList, setter) => {
    if (currentList.includes(value)) {
      setter(currentList.filter((item) => item !== value));
    } else {
      setter([...currentList, value]);
    }
  };

  // CRUD Operations
  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskForm.title.trim()) return;

    const assignee = TEAM_MEMBERS.find((m) => m.id === newTaskForm.assigneeId) || TEAM_MEMBERS[0];
    const createdTask = {
      id: `TASK-${Math.floor(1000 + Math.random() * 9000)}`,
      projectId: newTaskForm.projectId,
      title: newTaskForm.title.trim(),
      description: newTaskForm.description.trim() || 'No detailed description provided.',
      status: newTaskForm.status,
      priority: newTaskForm.priority,
      label: newTaskForm.label,
      assignee,
      dueDate: newTaskForm.dueDate,
      subtasks: [],
      comments: [],
    };

    setTasks([createdTask, ...tasks]);
    setNewTaskForm({
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
      label: 'feature',
      assigneeId: 'u1',
      projectId: 'PRJ-01',
      dueDate: '2026-12-15',
    });
    setIsCreateModalOpen(false);
    showToast(`Created ${createdTask.id}`);
  };

  const updateTaskField = (taskId, field, value) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, [field]: value } : t))
    );
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask((prev) => ({ ...prev, [field]: value }));
    }
  };

  const deleteTasks = (ids) => {
    setTasks((prev) => prev.filter((t) => !ids.includes(t.id)));
    setSelectedTaskIds((prev) => prev.filter((id) => !ids.includes(id)));
    if (selectedTask && ids.includes(selectedTask.id)) {
      setSelectedTask(null);
    }
    showToast(`Deleted ${ids.length} task(s)`);
  };

  // Subtasks & Comments
  const handleToggleSubtask = (subtaskId) => {
    if (!selectedTask) return;
    const updatedSubtasks = selectedTask.subtasks.map((s) =>
      s.id === subtaskId ? { ...s, completed: !s.completed } : s
    );
    updateTaskField(selectedTask.id, 'subtasks', updatedSubtasks);
  };

  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!newSubtask.trim() || !selectedTask) return;
    const updated = [
      ...selectedTask.subtasks,
      { id: `sub-${Date.now()}`, title: newSubtask.trim(), completed: false },
    ];
    updateTaskField(selectedTask.id, 'subtasks', updated);
    setNewSubtask('');
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !selectedTask) return;
    const updated = [
      ...selectedTask.comments,
      {
        id: `com-${Date.now()}`,
        author: TEAM_MEMBERS[0],
        text: newComment.trim(),
        time: 'Just now',
      },
    ];
    updateTaskField(selectedTask.id, 'comments', updated);
    setNewComment('');
  };

  // Sidebar Navigation Items
  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'My Tasks', icon: CheckSquare, badge: tasks.filter(t => t.status !== 'done').length },
    { id: 'projects', label: 'Projects', icon: FolderKanban, badge: projects.length },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // --- PAGE RENDERERS ---

  const renderDashboardPage = () => (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 mb-2">
            <Sparkles className="h-3 w-3 text-amber-500" />
            <span>Sprint 24 • Active</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Good afternoon, Aarav</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            You have <span className="font-medium text-zinc-900 dark:text-zinc-100">{metrics.inProgress} tasks in progress</span> and {metrics.highPriority} high-priority items requiring attention.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setActivePage('tasks')}>
            View All Tasks
          </Button>
          <Button onClick={() => setIsCreateModalOpen(true)} className="gap-1.5">
            <Plus className="h-4 w-4" />
            Create Task
          </Button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>Total Tasks</span>
            <Layers className="h-4 w-4 text-zinc-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold">{metrics.total}</span>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">+12%</span>
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Across {projects.length} active projects</p>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>In Progress</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold">{metrics.inProgress}</span>
            <span className="text-xs text-zinc-400">active</span>
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Currently being worked on</p>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>Completion Rate</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold">
              {Math.round((metrics.completed / (metrics.total || 1)) * 100)}%
            </span>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {metrics.completed}/{metrics.total}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="h-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${Math.round((metrics.completed / (metrics.total || 1)) * 100)}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>High Priority</span>
            <AlertCircle className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold">{metrics.highPriority}</span>
            <span className="text-xs font-medium text-rose-600 dark:text-rose-400">urgent</span>
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Needs immediate review</p>
        </div>
      </div>

      {/* Main Dashboard Split: Priority Tasks & Active Projects */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent / Priority Tasks */}
        <div className="lg:col-span-2 rounded-xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Priority & Active Tasks</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Click any task to inspect subtasks or update status</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setActivePage('tasks')} className="text-xs gap-1">
              See all <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {tasks.slice(0, 5).map((task) => {
              const StatusIcon = STATUS_CONFIG[task.status].icon;
              const PriorityIcon = PRIORITY_CONFIG[task.priority].icon;
              return (
                <div
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className="flex cursor-pointer items-center justify-between gap-4 py-3 transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40 px-2 rounded-lg"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <StatusIcon className={`h-4 w-4 shrink-0 ${STATUS_CONFIG[task.status].color}`} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {task.title}
                      </p>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-500">
                        <span className="font-mono">{task.id}</span>
                        <span>•</span>
                        <span>Due {task.dueDate}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Badge className={LABEL_CONFIG[task.label]}>{task.label}</Badge>
                    <PriorityIcon className={`h-4 w-4 ${PRIORITY_CONFIG[task.priority].color}`} />
                    <Avatar member={task.assignee} size="xs" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Projects Progress */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Projects Health</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Milestone completion</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setActivePage('projects')} className="text-xs gap-1">
              All <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="space-y-4">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => {
                  setProjectFilter(project.id);
                  setActivePage('tasks');
                }}
                className="cursor-pointer rounded-lg border border-zinc-100 bg-zinc-50/50 p-3.5 transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-700"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${project.color}`} />
                    <span className="text-sm font-semibold">{project.name}</span>
                  </div>
                  <span className="text-xs font-medium text-zinc-500">{project.progress}%</span>
                </div>
                <p className="mt-1 line-clamp-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {project.description}
                </p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <div
                    className={`h-full ${project.color} transition-all duration-500`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                  <div className="flex -space-x-1.5">
                    {project.members.map((m) => (
                      <Avatar key={m.id} member={m} size="xs" />
                    ))}
                  </div>
                  <span>Due {project.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTasksPage = () => (
    <div className="space-y-5">
      {/* Header & View Switcher */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tasks</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Manage, filter, and track sprint deliverables across views.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="inline-flex h-9 items-center rounded-lg bg-zinc-100 p-1 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400 self-start">
          <button
            onClick={() => setTaskViewMode('table')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
              taskViewMode === 'table'
                ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                : 'hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <LayoutList className="h-3.5 w-3.5" />
            List
          </button>
          <button
            onClick={() => setTaskViewMode('board')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
              taskViewMode === 'board'
                ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                : 'hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <Kanban className="h-3.5 w-3.5" />
            Board
          </button>
          <button
            onClick={() => setTaskViewMode('calendar')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
              taskViewMode === 'calendar'
                ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                : 'hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <CalendarIcon className="h-3.5 w-3.5" />
            Schedule
          </button>
        </div>
      </div>

      {/* Faceted Toolbar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative w-full sm:w-60">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Filter tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full rounded-md border border-zinc-200 bg-white pl-9 pr-3 text-sm shadow-xs placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-zinc-700"
            />
          </div>

          {/* Project Filter Dropdown */}
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="h-8 rounded-md border border-zinc-200 bg-white px-2.5 text-xs font-medium shadow-xs dark:border-zinc-800 dark:bg-zinc-950"
          >
            <option value="all">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* Status Popover */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setStatusMenuOpen(!statusMenuOpen);
                setPriorityMenuOpen(false);
              }}
              className="border-dashed gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Status</span>
              {statusFilter.length > 0 && (
                <>
                  <span className="mx-1 h-4 w-[1px] bg-zinc-200 dark:bg-zinc-800" />
                  <Badge className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100 border-transparent">
                    {statusFilter.length}
                  </Badge>
                </>
              )}
            </Button>

            {statusMenuOpen && (
              <div className="absolute left-0 z-20 mt-2 w-52 rounded-md border border-zinc-200 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
                <div className="px-2 py-1.5 text-xs font-semibold text-zinc-500">
                  Filter by status
                </div>
                {Object.entries(STATUS_CONFIG).map(([key, config]) => {
                  const Icon = config.icon;
                  const isSelected = statusFilter.includes(key);
                  return (
                    <button
                      key={key}
                      onClick={() => toggleFilter(key, statusFilter, setStatusFilter)}
                      className="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`flex h-4 w-4 items-center justify-center rounded-sm border ${
                            isSelected
                              ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900'
                              : 'border-zinc-300 dark:border-zinc-700'
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3" />}
                        </div>
                        <Icon className={`h-3.5 w-3.5 ${config.color}`} />
                        <span>{config.label}</span>
                      </div>
                      <span className="text-xs text-zinc-400">
                        {tasks.filter((t) => t.status === key).length}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Priority Popover */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setPriorityMenuOpen(!priorityMenuOpen);
                setStatusMenuOpen(false);
              }}
              className="border-dashed gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Priority</span>
              {priorityFilter.length > 0 && (
                <>
                  <span className="mx-1 h-4 w-[1px] bg-zinc-200 dark:bg-zinc-800" />
                  <Badge className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100 border-transparent">
                    {priorityFilter.length}
                  </Badge>
                </>
              )}
            </Button>

            {priorityMenuOpen && (
              <div className="absolute left-0 z-20 mt-2 w-48 rounded-md border border-zinc-200 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
                <div className="px-2 py-1.5 text-xs font-semibold text-zinc-500">
                  Filter by priority
                </div>
                {Object.entries(PRIORITY_CONFIG).map(([key, config]) => {
                  const Icon = config.icon;
                  const isSelected = priorityFilter.includes(key);
                  return (
                    <button
                      key={key}
                      onClick={() => toggleFilter(key, priorityFilter, setPriorityFilter)}
                      className="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`flex h-4 w-4 items-center justify-center rounded-sm border ${
                            isSelected
                              ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900'
                              : 'border-zinc-300 dark:border-zinc-700'
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3" />}
                        </div>
                        <Icon className={`h-3.5 w-3.5 ${config.color}`} />
                        <span>{config.label}</span>
                      </div>
                      <span className="text-xs text-zinc-400">
                        {tasks.filter((t) => t.priority === key).length}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {(statusFilter.length > 0 || priorityFilter.length > 0 || searchQuery || projectFilter !== 'all') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setStatusFilter([]);
                setPriorityFilter([]);
                setSearchQuery('');
                setProjectFilter('all');
              }}
              className="gap-1 px-2 text-zinc-500"
            >
              <span>Reset</span>
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>

        {/* Bulk Actions */}
        {selectedTaskIds.length > 0 && (
          <div className="flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-1 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
            <span className="text-xs font-medium">{selectedTaskIds.length} selected</span>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => deleteTasks(selectedTaskIds)}
              className="h-7 px-2 text-xs gap-1"
            >
              <Trash2 className="h-3 w-3" />
              Delete
            </Button>
          </div>
        )}
      </div>

      {/* VIEW A: DATA TABLE */}
      {taskViewMode === 'table' && (
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/50 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400">
                  <th className="w-10 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={
                        filteredTasks.length > 0 &&
                        selectedTaskIds.length === filteredTasks.length
                      }
                      onChange={toggleSelectAll}
                      className="h-4 w-4 rounded border-zinc-300 accent-zinc-900 dark:border-zinc-700 dark:accent-zinc-50 cursor-pointer"
                    />
                  </th>
                  <th className="w-28 px-4 py-3 font-medium">Task</th>
                  <th className="px-4 py-3 font-medium">Title</th>
                  <th className="w-36 px-4 py-3 font-medium">Status</th>
                  <th className="w-28 px-4 py-3 font-medium">Priority</th>
                  <th className="w-32 px-4 py-3 font-medium">Assignee</th>
                  <th className="w-12 px-4 py-3 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {filteredTasks.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-12 text-center text-sm text-zinc-500 dark:text-zinc-400"
                    >
                      No tasks match your current filters.
                    </td>
                  </tr>
                ) : (
                  filteredTasks.map((task) => {
                    const StatusIcon = STATUS_CONFIG[task.status].icon;
                    const PriorityIcon = PRIORITY_CONFIG[task.priority].icon;
                    const isSelected = selectedTaskIds.includes(task.id);

                    return (
                      <tr
                        key={task.id}
                        className={`group transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-900/50 ${
                          isSelected ? 'bg-zinc-50 dark:bg-zinc-900/80' : ''
                        }`}
                      >
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelectRow(task.id)}
                            className="h-4 w-4 rounded border-zinc-300 accent-zinc-900 dark:border-zinc-700 dark:accent-zinc-50 cursor-pointer"
                          />
                        </td>
                        <td
                          onClick={() => setSelectedTask(task)}
                          className="cursor-pointer whitespace-nowrap px-4 py-3 font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400"
                        >
                          {task.id}
                        </td>
                        <td
                          onClick={() => setSelectedTask(task)}
                          className="cursor-pointer px-4 py-3"
                        >
                          <div className="flex items-center gap-2">
                            <Badge className={LABEL_CONFIG[task.label]}>{task.label}</Badge>
                            <span className="line-clamp-1 font-medium text-zinc-900 group-hover:underline dark:text-zinc-100">
                              {task.title}
                            </span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <div className="flex items-center gap-2">
                            <StatusIcon
                              className={`h-4 w-4 ${STATUS_CONFIG[task.status].color}`}
                            />
                            <span className="text-zinc-700 dark:text-zinc-300">
                              {STATUS_CONFIG[task.status].label}
                            </span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <PriorityIcon
                              className={`h-4 w-4 ${PRIORITY_CONFIG[task.priority].color}`}
                            />
                            <span className="text-zinc-700 dark:text-zinc-300">
                              {PRIORITY_CONFIG[task.priority].label}
                            </span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Avatar member={task.assignee} size="xs" />
                            <span className="text-xs text-zinc-600 dark:text-zinc-400">
                              {task.assignee.name.split(' ')[0]}
                            </span>
                          </div>
                        </td>
                        <td className="relative whitespace-nowrap px-4 py-3 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              setActiveRowMenu(activeRowMenu === task.id ? null : task.id)
                            }
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>

                          {activeRowMenu === task.id && (
                            <div className="absolute right-8 top-10 z-20 w-40 rounded-md border border-zinc-200 bg-white p-1 text-left shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
                              <button
                                onClick={() => {
                                  setSelectedTask(task);
                                  setActiveRowMenu(null);
                                }}
                                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                                View / Edit Details
                              </button>
                              <button
                                onClick={() => {
                                  updateTaskField(task.id, 'status', 'done');
                                  setActiveRowMenu(null);
                                  showToast(`Marked ${task.id} as Done`);
                                }}
                                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                                Mark as Done
                              </button>
                              <div className="my-1 h-[1px] bg-zinc-100 dark:bg-zinc-800" />
                              <button
                                onClick={() => {
                                  deleteTasks([task.id]);
                                  setActiveRowMenu(null);
                                }}
                                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Delete Task
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-200 px-4 py-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            <span>
              {selectedTaskIds.length} of {filteredTasks.length} row(s) selected.
            </span>
            <span>Showing {filteredTasks.length} tasks</span>
          </div>
        </div>
      )}

      {/* VIEW B: INTERACTIVE KANBAN BOARD (WITH DRAG & DROP) */}
      {taskViewMode === 'board' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {['backlog', 'todo', 'in-progress', 'done'].map((statusKey) => {
            const statusInfo = STATUS_CONFIG[statusKey];
            const StatusIcon = statusInfo.icon;
            const columnTasks = filteredTasks.filter((t) => t.status === statusKey);

            return (
              <div
                key={statusKey}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedTaskId) {
                    updateTaskField(draggedTaskId, 'status', statusKey);
                    showToast(`Moved ${draggedTaskId} to ${statusInfo.label}`);
                    setDraggedTaskId(null);
                  }
                }}
                className="flex min-h-[420px] flex-col rounded-xl border border-zinc-200 bg-zinc-100/50 p-3 transition-colors dark:border-zinc-800 dark:bg-zinc-900/30"
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <StatusIcon className={`h-4 w-4 ${statusInfo.color}`} />
                    <h3 className="text-sm font-semibold">{statusInfo.label}</h3>
                    <span className="rounded-full bg-zinc-200/80 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {columnTasks.length}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setNewTaskForm((prev) => ({ ...prev, status: statusKey }));
                      setIsCreateModalOpen(true);
                    }}
                    className="rounded p-1 text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col gap-2.5">
                  {columnTasks.map((task) => {
                    const PriorityIcon = PRIORITY_CONFIG[task.priority].icon;
                    const completedSubtasks = task.subtasks.filter((s) => s.completed).length;

                    return (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={() => setDraggedTaskId(task.id)}
                        onClick={() => setSelectedTask(task)}
                        className="cursor-grab active:cursor-grabbing rounded-lg border border-zinc-200 bg-white p-3.5 shadow-xs transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <span className="font-mono text-[11px] font-medium text-zinc-400">
                            {task.id}
                          </span>
                          <Badge className={LABEL_CONFIG[task.label]}>{task.label}</Badge>
                        </div>

                        <p className="mb-3 line-clamp-2 text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100">
                          {task.title}
                        </p>

                        <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-900">
                          <div className="flex items-center gap-2.5 text-xs text-zinc-500">
                            <PriorityIcon
                              className={`h-3.5 w-3.5 ${PRIORITY_CONFIG[task.priority].color}`}
                            />
                            {task.subtasks.length > 0 && (
                              <span className="flex items-center gap-1">
                                <CheckSquare className="h-3 w-3" />
                                {completedSubtasks}/{task.subtasks.length}
                              </span>
                            )}
                            {task.comments.length > 0 && (
                              <span className="flex items-center gap-1">
                                <MessageSquare className="h-3 w-3" />
                                {task.comments.length}
                              </span>
                            )}
                          </div>

                          <Avatar member={task.assignee} size="xs" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW C: SCHEDULE / TIMELINE VIEW */}
      {taskViewMode === 'calendar' && (
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Upcoming Deadlines (December 2026)</h3>
            <span className="text-xs text-zinc-500">Sorted chronologically by due date</span>
          </div>
          <div className="space-y-3">
            {[...filteredTasks]
              .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
              .map((task) => {
                const StatusIcon = STATUS_CONFIG[task.status].icon;
                return (
                  <div
                    key={task.id}
                    onClick={() => setSelectedTask(task)}
                    className="flex cursor-pointer flex-col justify-between gap-3 rounded-lg border border-zinc-200 p-3.5 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900/50 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-12 shrink-0 flex-col items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-center dark:border-zinc-800 dark:bg-zinc-900">
                        <span className="text-[10px] font-semibold uppercase text-zinc-400">
                          DEC
                        </span>
                        <span className="text-sm font-bold">{task.dueDate.split('-')[2]}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-zinc-400">{task.id}</span>
                          <Badge className={LABEL_CONFIG[task.label]}>{task.label}</Badge>
                        </div>
                        <p className="mt-0.5 text-sm font-medium">{task.title}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <div className="flex items-center gap-1.5 text-xs">
                        <StatusIcon className={`h-4 w-4 ${STATUS_CONFIG[task.status].color}`} />
                        <span>{STATUS_CONFIG[task.status].label}</span>
                      </div>
                      <Avatar member={task.assignee} size="sm" />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );

  const renderProjectsPage = () => (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Track initiatives, team allocations, and delivery milestones.
          </p>
        </div>
        <Button
          onClick={() => {
            const newProj = {
              id: `PRJ-0${projects.length + 1}`,
              name: `Initiative #${projects.length + 1}`,
              description: 'New cross-functional product sprint and engineering roadmap.',
              status: 'Active',
              progress: 10,
              dueDate: 'Feb 14, 2027',
              lead: TEAM_MEMBERS[0],
              members: [TEAM_MEMBERS[0], TEAM_MEMBERS[1]],
              color: 'bg-blue-500',
            };
            setProjects([...projects, newProj]);
            showToast(`Created ${newProj.name}`);
          }}
          className="gap-1.5"
        >
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const projectTaskCount = tasks.filter((t) => t.projectId === project.id).length;
          return (
            <div
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-xs transition-all hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-zinc-400">
                    {project.id}
                  </span>
                  <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">
                    {project.status}
                  </Badge>
                </div>

                <div className="mt-3 flex items-center gap-2.5">
                  <span className={`h-3 w-3 rounded-full ${project.color}`} />
                  <h3 className="text-base font-semibold">{project.name}</h3>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-zinc-500">Progress</span>
                    <span className="font-semibold">{project.progress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div
                      className={`h-full ${project.color}`}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
                  <div className="flex -space-x-2">
                    {project.members.map((m) => (
                      <Avatar key={m.id} member={m} size="sm" />
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setProjectFilter(project.id);
                      setActivePage('tasks');
                    }}
                    className="text-xs gap-1"
                  >
                    <span>{projectTaskCount} Tasks</span>
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderTeamPage = () => (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Team Directory</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            View workload distribution, roles, and active status across your workspace.
          </p>
        </div>
        <Button onClick={() => showToast('Invite link copied to clipboard')} className="gap-1.5">
          <Mail className="h-4 w-4" />
          Invite Member
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {TEAM_MEMBERS.map((member) => {
          const assignedTasks = tasks.filter((t) => t.assignee.id === member.id);
          const completedCount = assignedTasks.filter((t) => t.status === 'done').length;

          return (
            <div
              key={member.id}
              className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40"
            >
              <div className="flex items-center gap-4">
                <Avatar member={member} size="lg" />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold">{member.name}</h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          member.status === 'Online'
                            ? 'bg-emerald-500'
                            : member.status === 'In Meeting'
                            ? 'bg-amber-500'
                            : 'bg-zinc-400'
                        }`}
                      />
                      {member.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {member.role} • {member.department}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{member.email}</p>
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg font-bold">{assignedTasks.length}</div>
                <div className="text-[11px] text-zinc-500">Assigned Tasks</div>
                <div className="mt-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  {completedCount} completed
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderAnalyticsPage = () => {
    const statusBreakdown = Object.entries(STATUS_CONFIG).map(([key, cfg]) => ({
      key,
      label: cfg.label,
      dot: cfg.dot,
      count: tasks.filter((t) => t.status === key).length,
    }));

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Sprint Analytics</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Velocity metrics, issue breakdown, and team throughput insights.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Status Distribution Bar Chart */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40">
            <h3 className="text-base font-semibold">Tasks by Status</h3>
            <p className="text-xs text-zinc-500 mb-6">Current sprint distribution</p>

            <div className="space-y-4">
              {statusBreakdown.map((item) => {
                const pct = Math.round((item.count / (tasks.length || 1)) * 100);
                return (
                  <div key={item.key}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${item.dot}`} />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <span className="text-zinc-500">
                        {item.count} tasks ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <div
                        className={`h-full ${item.dot} transition-all duration-500`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Weekly Velocity Simulation */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold">Sprint Velocity</h3>
                <p className="text-xs text-zinc-500">Story points completed per week</p>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 gap-1">
                <TrendingUp className="h-3 w-3" /> +18.4%
              </Badge>
            </div>

            <div className="flex h-44 items-end justify-between gap-3 pt-4">
              {[
                { week: 'W1', val: 45 },
                { week: 'W2', val: 62 },
                { week: 'W3', val: 58 },
                { week: 'W4', val: 80 },
                { week: 'W5', val: 74 },
                { week: 'W6', val: 92 },
              ].map((bar) => (
                <div key={bar.week} className="flex flex-1 flex-col items-center gap-2">
                  <div className="relative flex w-full justify-center">
                    <div
                      className="w-full max-w-[36px] rounded-t-md bg-zinc-900 transition-all hover:opacity-80 dark:bg-zinc-100"
                      style={{ height: `${bar.val * 1.4}px` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-zinc-500">{bar.week}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSettingsPage = () => (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Workspace Settings</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Manage your workspace profile, notifications, and appearance preferences.
        </p>
      </div>

      {/* General Card */}
      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40 space-y-4">
        <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
          <Sliders className="h-4 w-4 text-zinc-500" />
          <h2 className="text-base font-semibold">General Information</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium">Workspace Name</label>
            <input
              type="text"
              value={workspaceSettings.name}
              onChange={(e) =>
                setWorkspaceSettings({ ...workspaceSettings, name: e.target.value })
              }
              className="h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm dark:border-zinc-800"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Workspace URL Slug</label>
            <input
              type="text"
              value={workspaceSettings.slug}
              onChange={(e) =>
                setWorkspaceSettings({ ...workspaceSettings, slug: e.target.value })
              }
              className="h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm font-mono dark:border-zinc-800"
            />
          </div>
        </div>

        <div className="pt-2">
          <Button onClick={() => showToast('Workspace settings saved')}>Save Changes</Button>
        </div>
      </div>

      {/* Preferences & Switches */}
      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40 space-y-4">
        <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
          <Shield className="h-4 w-4 text-zinc-500" />
          <h2 className="text-base font-semibold">Notifications & Automation</h2>
        </div>

        {[
          {
            key: 'emailDigest',
            title: 'Weekly Sprint Email Digest',
            desc: 'Receive a Monday morning summary of overdue and upcoming tasks.',
          },
          {
            key: 'desktopNotifications',
            title: 'Real-time Mention Alerts',
            desc: 'Notify immediately when someone mentions you in a task comment.',
          },
          {
            key: 'autoArchiveDone',
            title: 'Auto-archive Completed Tasks',
            desc: 'Automatically move tasks marked Done for over 30 days into archive.',
          },
        ].map((item) => (
          <div key={item.key} className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium">{item.title}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.desc}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                setWorkspaceSettings({
                  ...workspaceSettings,
                  [item.key]: !workspaceSettings[item.key],
                })
              }
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                workspaceSettings[item.key]
                  ? 'bg-zinc-900 dark:bg-zinc-50'
                  : 'bg-zinc-200 dark:bg-zinc-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition dark:bg-zinc-900 ${
                  workspaceSettings[item.key] ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="flex min-h-screen bg-zinc-50/60 text-zinc-950 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-50 font-sans antialiased">
        {/* MOBILE SIDEBAR BACKDROP */}
        {mobileSidebarOpen && (
          <div
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
          />
        )}

        {/* COLLAPSIBLE SIDEBAR (SHADCN SIDEBAR STYLE) */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-zinc-200 bg-white transition-all duration-300 dark:border-zinc-800 dark:bg-zinc-950 lg:static ${
            sidebarOpen ? 'w-64' : 'w-[70px]'
          } ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        >
          {/* Sidebar Brand Header */}
          <div className="flex h-14 items-center justify-between border-b border-zinc-200 px-4 dark:border-zinc-800">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900">
                <Layers className="h-4 w-4" />
              </div>
              {sidebarOpen && (
                <div className="truncate">
                  <div className="truncate text-sm font-semibold tracking-tight">
                    {workspaceSettings.name}
                  </div>
                  <div className="text-[11px] text-zinc-500">Pro Plan</div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Command Trigger inside Sidebar */}
          {sidebarOpen && (
            <div className="p-3">
              <button
                onClick={() => setIsCommandOpen(true)}
                className="flex w-full items-center justify-between rounded-md border border-zinc-200 bg-zinc-50/70 px-3 py-1.5 text-xs text-zinc-500 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:bg-zinc-900 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Search className="h-3.5 w-3.5" />
                  Quick search...
                </span>
                <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] shadow-2xs dark:bg-zinc-800">
                  ⌘K
                </kbd>
              </button>
            </div>
          )}

          {/* Main Navigation Links */}
          <nav className="flex-1 space-y-1 px-3 py-2">
            {sidebarOpen && (
              <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Workspace
              </div>
            )}
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setMobileSidebarOpen(false);
                  }}
                  title={!sidebarOpen ? item.label : undefined}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    {sidebarOpen && <span>{item.label}</span>}
                  </div>
                  {sidebarOpen && item.badge !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Footer: User Profile */}
          <div className="border-t border-zinc-200 p-3 dark:border-zinc-800">
            <div className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              <Avatar member={TEAM_MEMBERS[0]} size="md" />
              {sidebarOpen && (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold">{TEAM_MEMBERS[0].name}</p>
                  <p className="truncate text-[11px] text-zinc-500">{TEAM_MEMBERS[0].email}</p>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* MAIN WORKSPACE AREA */}
        <div className="flex flex-1 flex-col min-w-0">
          {/* TOP NAVBAR */}
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-zinc-200 bg-white/80 px-4 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80 sm:px-6">
            <div className="flex items-center gap-3">
              {/* Mobile Sidebar Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileSidebarOpen(true)}
              >
                <PanelLeft className="h-4 w-4" />
              </Button>

              {/* Desktop Sidebar Collapse Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="hidden lg:inline-flex"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                title="Toggle Sidebar"
              >
                <PanelLeft className="h-4 w-4" />
              </Button>

              <div className="h-4 w-[1px] bg-zinc-200 dark:bg-zinc-800" />

              {/* Breadcrumbs */}
              <nav className="flex items-center gap-1.5 text-sm">
                <span className="text-zinc-500 dark:text-zinc-400">Workspace</span>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <span className="font-medium capitalize">{activePage}</span>
              </nav>
            </div>

            {/* Header Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsCommandOpen(true)}
                className="hidden sm:inline-flex gap-2 text-xs text-zinc-500"
              >
                <Command className="h-3.5 w-3.5" />
                <span>Command</span>
                <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] dark:bg-zinc-800">
                  ⌘K
                </kbd>
              </Button>

              {/* Notifications Popover */}
              <div className="relative">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="relative"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
                </Button>

                {notificationsOpen && (
                  <div className="absolute right-0 z-30 mt-2 w-80 rounded-xl border border-zinc-200 bg-white p-3 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold">Notifications</span>
                      <span className="text-[11px] text-zinc-400">2 unread</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="rounded-lg bg-zinc-50 p-2.5 dark:bg-zinc-900">
                        <p className="font-medium">Maya Gurung commented on TASK-8782</p>
                        <p className="mt-0.5 text-zinc-500">
                          &quot;Make sure the icons stay crisp on Retina screens.&quot;
                        </p>
                      </div>
                      <div className="rounded-lg bg-zinc-50 p-2.5 dark:bg-zinc-900">
                        <p className="font-medium">TASK-7839 marked High Priority</p>
                        <p className="mt-0.5 text-zinc-500">Assigned to Rohan Thapa</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>

              <Button size="sm" onClick={() => setIsCreateModalOpen(true)} className="gap-1.5">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">New Task</span>
              </Button>
            </div>
          </header>

          {/* DYNAMIC PAGE CONTENT */}
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
            {activePage === 'dashboard' && renderDashboardPage()}
            {activePage === 'tasks' && renderTasksPage()}
            {activePage === 'projects' && renderProjectsPage()}
            {activePage === 'team' && renderTeamPage()}
            {activePage === 'analytics' && renderAnalyticsPage()}
            {activePage === 'settings' && renderSettingsPage()}
          </main>
        </div>

        {/* TOAST NOTIFICATION */}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg dark:border-zinc-800 dark:bg-zinc-50 dark:text-zinc-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* COMMAND PALETTE (⌘K) */}
        {isCommandOpen && (
          <div
            onClick={() => setIsCommandOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-24 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex items-center border-b border-zinc-200 px-3 dark:border-zinc-800">
                <Search className="h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Type a command or search tasks..."
                  value={commandSearch}
                  onChange={(e) => setCommandSearch(e.target.value)}
                  className="h-11 w-full bg-transparent px-3 text-sm focus:outline-none"
                />
                <button
                  onClick={() => setIsCommandOpen(false)}
                  className="rounded border border-zinc-200 px-1.5 py-0.5 text-[10px] text-zinc-400 dark:border-zinc-800"
                >
                  ESC
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto p-2 space-y-3">
                <div>
                  <div className="px-2 py-1 text-[11px] font-semibold text-zinc-400">
                    Quick Actions
                  </div>
                  <button
                    onClick={() => {
                      setIsCommandOpen(false);
                      setIsCreateModalOpen(true);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Create New Task</span>
                  </button>
                  <button
                    onClick={() => {
                      setDarkMode(!darkMode);
                      setIsCommandOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                    <span>Toggle Dark / Light Theme</span>
                  </button>
                </div>

                <div>
                  <div className="px-2 py-1 text-[11px] font-semibold text-zinc-400">
                    Navigate To Page
                  </div>
                  {NAV_ITEMS.map((nav) => {
                    const Icon = nav.icon;
                    return (
                      <button
                        key={nav.id}
                        onClick={() => {
                          setActivePage(nav.id);
                          setIsCommandOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                      >
                        <Icon className="h-3.5 w-3.5 text-zinc-500" />
                        <span>Go to {nav.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CREATE TASK MODAL (SHADCN DIALOG) */}
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
            <div className="w-full max-w-lg rounded-xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Create New Task</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Add a new issue or deliverable to your workspace.
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsCreateModalOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <form onSubmit={handleCreateTask} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Task Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Implement OAuth2 refresh token rotation"
                    value={newTaskForm.title}
                    onChange={(e) =>
                      setNewTaskForm({ ...newTaskForm, title: e.target.value })
                    }
                    className="h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm focus:border-zinc-400 focus:outline-none dark:border-zinc-800"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium">Description</label>
                  <textarea
                    rows={3}
                    placeholder="Add acceptance criteria, context, or links..."
                    value={newTaskForm.description}
                    onChange={(e) =>
                      setNewTaskForm({ ...newTaskForm, description: e.target.value })
                    }
                    className="w-full rounded-md border border-zinc-200 bg-transparent p-3 text-sm focus:border-zinc-400 focus:outline-none dark:border-zinc-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Project</label>
                    <select
                      value={newTaskForm.projectId}
                      onChange={(e) =>
                        setNewTaskForm({ ...newTaskForm, projectId: e.target.value })
                      }
                      className="h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Assignee</label>
                    <select
                      value={newTaskForm.assigneeId}
                      onChange={(e) =>
                        setNewTaskForm({ ...newTaskForm, assigneeId: e.target.value })
                      }
                      className="h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      {TEAM_MEMBERS.map((member) => (
                        <option key={member.id} value={member.id}>
                          {member.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Status</label>
                    <select
                      value={newTaskForm.status}
                      onChange={(e) =>
                        setNewTaskForm({ ...newTaskForm, status: e.target.value })
                      }
                      className="h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      {Object.entries(STATUS_CONFIG).map(([key, val]) => (
                        <option key={key} value={key}>
                          {val.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Priority</label>
                    <select
                      value={newTaskForm.priority}
                      onChange={(e) =>
                        setNewTaskForm({ ...newTaskForm, priority: e.target.value })
                      }
                      className="h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      {Object.entries(PRIORITY_CONFIG).map(([key, val]) => (
                        <option key={key} value={key}>
                          {val.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsCreateModalOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">Create Task</Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* TASK DETAILS SLIDE-OVER DRAWER (SHADCN SHEET) */}
        {selectedTask && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
            <div className="flex h-full w-full max-w-xl flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-zinc-500">
                    {selectedTask.id}
                  </span>
                  <Badge className={LABEL_CONFIG[selectedTask.label]}>
                    {selectedTask.label}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteTasks([selectedTask.id])}
                    className="text-rose-500 hover:text-rose-600"
                    title="Delete task"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedTask(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                  <h2 className="text-lg font-semibold leading-snug">
                    {selectedTask.title}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {selectedTask.description}
                  </p>
                </div>

                {/* Properties Grid */}
                <div className="grid grid-cols-2 gap-4 rounded-lg border border-zinc-200 bg-zinc-50/50 p-4 text-sm dark:border-zinc-800 dark:bg-zinc-900/40">
                  <div>
                    <span className="block text-xs font-medium text-zinc-500 mb-1">
                      Status
                    </span>
                    <select
                      value={selectedTask.status}
                      onChange={(e) =>
                        updateTaskField(selectedTask.id, 'status', e.target.value)
                      }
                      className="h-8 w-full rounded-md border border-zinc-200 bg-white px-2 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      {Object.entries(STATUS_CONFIG).map(([key, val]) => (
                        <option key={key} value={key}>
                          {val.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-zinc-500 mb-1">
                      Priority
                    </span>
                    <select
                      value={selectedTask.priority}
                      onChange={(e) =>
                        updateTaskField(selectedTask.id, 'priority', e.target.value)
                      }
                      className="h-8 w-full rounded-md border border-zinc-200 bg-white px-2 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      {Object.entries(PRIORITY_CONFIG).map(([key, val]) => (
                        <option key={key} value={key}>
                          {val.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-zinc-500 mb-1">
                      Assignee
                    </span>
                    <div className="flex items-center gap-2 pt-1">
                      <Avatar member={selectedTask.assignee} size="xs" />
                      <span className="text-xs font-medium">
                        {selectedTask.assignee.name}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-zinc-500 mb-1">
                      Due Date
                    </span>
                    <div className="flex items-center gap-1.5 pt-1 text-xs font-medium">
                      <CalendarIcon className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{selectedTask.dueDate}</span>
                    </div>
                  </div>
                </div>

                {/* Subtasks */}
                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Subtasks ({selectedTask.subtasks.filter((s) => s.completed).length}/
                    {selectedTask.subtasks.length})
                  </h3>

                  <div className="space-y-2 mb-3">
                    {selectedTask.subtasks.map((sub) => (
                      <div
                        key={sub.id}
                        onClick={() => handleToggleSubtask(sub.id)}
                        className="flex cursor-pointer items-center gap-2.5 rounded-md border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900/50"
                      >
                        <input
                          type="checkbox"
                          checked={sub.completed}
                          onChange={() => {}}
                          className="h-4 w-4 rounded accent-zinc-900 dark:accent-zinc-50 cursor-pointer"
                        />
                        <span
                          className={
                            sub.completed
                              ? 'line-through text-zinc-400'
                              : 'text-zinc-800 dark:text-zinc-200'
                          }
                        >
                          {sub.title}
                        </span>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleAddSubtask} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add a subtask..."
                      value={newSubtask}
                      onChange={(e) => setNewSubtask(e.target.value)}
                      className="h-8 flex-1 rounded-md border border-zinc-200 bg-transparent px-3 text-xs focus:border-zinc-400 focus:outline-none dark:border-zinc-800"
                    />
                    <Button type="submit" size="sm" variant="secondary">
                      Add
                    </Button>
                  </form>
                </div>

                {/* Activity & Comments */}
                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Activity & Comments
                  </h3>
                  <div className="space-y-3 mb-4">
                    {selectedTask.comments.length === 0 ? (
                      <p className="text-xs text-zinc-400">No comments yet.</p>
                    ) : (
                      selectedTask.comments.map((comment) => (
                        <div
                          key={comment.id}
                          className="flex gap-3 rounded-lg border border-zinc-100 bg-zinc-50/70 p-3 dark:border-zinc-800/80 dark:bg-zinc-900/40"
                        >
                          <Avatar member={comment.author} size="sm" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold">
                                {comment.author.name}
                              </span>
                              <span className="text-[11px] text-zinc-400">
                                {comment.time}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-300">
                              {comment.text}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={handleAddComment} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Write a comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="h-9 flex-1 rounded-md border border-zinc-200 bg-transparent px-3 text-xs focus:border-zinc-400 focus:outline-none dark:border-zinc-800"
                    />
                    <Button type="submit" size="sm" className="gap-1.5">
                      <Send className="h-3.5 w-3.5" />
                      Send
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}