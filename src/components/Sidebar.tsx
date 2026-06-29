import type { MouseEvent } from "react";

export type SidebarPage = "dashboard" | "historial" | "logs";

interface SidebarProps {
    activePage: SidebarPage;
    onNavigate?: (page: SidebarPage) => void;
}

export default function Sidebar({ activePage, onNavigate }: SidebarProps) {
    const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, page: SidebarPage) => {
        event.preventDefault();
        onNavigate?.(page);
    };

    const getItemClass = (page: SidebarPage) => {
        const baseClass =
            "flex items-center gap-3 px-4 py-3 transition-colors duration-200 cursor-pointer active:opacity-80";

        const activeClass =
            "bg-secondary-container text-on-secondary-container border-l-4 border-secondary";

        const inactiveClass =
            "text-on-primary-container/70 hover:text-on-primary-container hover:bg-surface-variant/10";

        return `${baseClass} ${activePage === page ? activeClass : inactiveClass}`;
    };

    return (
        <aside className="w-[260px] h-screen fixed left-0 top-0 bg-primary-container flex flex-col py-6 border-r border-outline-variant z-50">
            <div className="px-6 mb-10">
                <h1 className="font-headline-md text-headline-md font-bold text-on-secondary-container">
                    ParkIoT Admin
                </h1>
                <p className="font-label-md text-label-md text-on-primary-container/60 uppercase tracking-widest mt-1">
                    Facility Management
                </p>
            </div>

            <nav className="flex-1 flex flex-col gap-1">
                <a
                    className={getItemClass("dashboard")}
                    href="#"
                    onClick={(event) => handleNavigate(event, "dashboard")}
                >
                    <span className="material-symbols-outlined">dashboard</span>
                    <span className="font-label-md text-label-md">Dashboard en Vivo</span>
                </a>

                <a
                    className={getItemClass("historial")}
                    href="#"
                    onClick={(event) => handleNavigate(event, "historial")}
                >
                    <span className="material-symbols-outlined">history</span>
                    <span className="font-label-md text-label-md">Historial y Pagos</span>
                </a>

                <a
                    className={getItemClass("logs")}
                    href="#"
                    onClick={(event) => handleNavigate(event, "logs")}
                >
                    <span className="material-symbols-outlined">terminal</span>
                    <span className="font-label-md text-label-md">Logs del Sistema</span>
                </a>
            </nav>

            <div className="mt-auto px-4 flex flex-col gap-1 pt-6 border-t border-on-primary-container/10">
                <a
                    className="flex items-center gap-3 px-4 py-3 text-on-primary-container/70 hover:text-on-primary-container hover:bg-surface-variant/10 transition-colors duration-200 cursor-pointer active:opacity-80"
                    href="#"
                >
                    <span className="material-symbols-outlined">person</span>
                    <span className="font-label-md text-label-md">Mi Cuenta</span>
                </a>

                <a
                    className="flex items-center gap-3 px-4 py-3 text-on-primary-container/70 hover:text-on-primary-container hover:bg-surface-variant/10 transition-colors duration-200 cursor-pointer active:opacity-80"
                    href="#"
                >
                    <span className="material-symbols-outlined">logout</span>
                    <span className="font-label-md text-label-md">Cerrar Sesión</span>
                </a>

                <button className="mt-4 mx-2 bg-on-secondary-container/10 border border-on-secondary-container/20 text-on-secondary-container py-2.5 rounded hover:bg-on-secondary-container/20 transition-all font-label-md text-label-md">
                    System Settings
                </button>
            </div>
        </aside>
    );
}