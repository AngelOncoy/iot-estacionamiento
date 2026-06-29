interface TopbarProps {
    title?: string;
    statusText?: string;
    userName?: string;
    userRole?: string;
    userInitials?: string;
}

export default function Topbar({
                                   title = "IoT Parking System",
                                   statusText = "Hardware Online",
                                   userName = "Admin Operativo",
                                   userRole = "Sucursal Central",
                                   userInitials = "AO",
                               }: TopbarProps) {
    return (
        <header className="h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant flex justify-between items-center px-container-padding w-full">
            <div className="flex items-center gap-4">
                <h2 className="font-headline-sm text-headline-sm font-semibold text-on-surface">
                    {title}
                </h2>

                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-label-md text-[10px] flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                    {statusText}
        </span>
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2 text-on-surface-variant hover:bg-surface-container-high transition-colors active:scale-95 rounded-full">
                    <span className="material-symbols-outlined">notifications</span>
                </button>

                <button className="p-2 text-on-surface-variant hover:bg-surface-container-high transition-colors active:scale-95 rounded-full">
                    <span className="material-symbols-outlined">settings</span>
                </button>

                <div className="h-8 w-px bg-outline-variant mx-1"></div>

                <div className="flex items-center gap-3 pl-2">
                    <div className="text-right">
                        <p className="font-label-md text-label-md text-on-surface">
                            {userName}
                        </p>
                        <p className="text-[10px] text-on-surface-variant">
                            {userRole}
                        </p>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-secondary-fixed-dim flex items-center justify-center text-on-secondary-fixed font-bold text-xs">
                        {userInitials}
                    </div>
                </div>
            </div>
        </header>
    );
}