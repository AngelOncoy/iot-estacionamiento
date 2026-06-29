import { useState } from "react";
import DashboardEnVivo from "./pages/DashboardEnVivo";
import HistorialPagos from "./pages/HistorialPagos";
import LogsAuditoria from "./pages/LogsAuditoria";
import type { SidebarPage } from "./components/Sidebar";

function App() {
  const [activePage, setActivePage] = useState<SidebarPage>("dashboard");

  if (activePage === "historial") {
    return <HistorialPagos onNavigate={setActivePage} />;
  }

  if (activePage === "logs") {
    return <LogsAuditoria onNavigate={setActivePage} />;
  }

  return <DashboardEnVivo onNavigate={setActivePage} />;
}

export default App;