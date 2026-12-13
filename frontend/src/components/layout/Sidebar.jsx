import { NavLink } from "react-router-dom";
import { CheckSquare, FolderKanban, Layers } from "lucide-react";

// Add Dashboard, Team, Analytics here when those pages exist
const links = [
    { to: "/tasks", label: "My Tasks", icon: CheckSquare },
    { to: "/projects", label: "My Projects", icon: FolderKanban },
];

export default function Sidebar(){
    return (
        <aside className="flex w-64 shrink-0 flex-col border-r bg-sidebar">
            <div className="flex items-center gap-3 border-b p-5">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Layers className="size-5" />
                </div>
                <div>
                    <p className="text-sm font-semibold leading-none">Task Manager</p>
                    <p className="mt-1 text-xs text-muted-foreground">Workspace</p>
                </div>
            </div>

            <nav className="flex flex-1 flex-col gap-1 p-3">
                <p className="px-3 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Workspace</p>
                {links.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) => 
                            `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? "bg-primary text-primary-foreground": "text-muted-foreground hover:bg-muted hover:text-foreground"}`
                        }
                    >
                        <Icon className="size-4" />
                        {label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}