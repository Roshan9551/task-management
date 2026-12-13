import { useLocation } from "react-router-dom";

const TITLES = {
  "/tasks": "Tasks",
  "/projects": "Projects",
};

export default function Topbar(){
    const { pathname } = useLocation();

    return(
        <header className="flex h-14 shrink-0 items-center border-b px-8">
            <span className="text-sm text-muted-foreground">Workspace</span>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="text-sm font-medium">{TITLES[pathname] ?? ""}</span>
        </header>
    );
}