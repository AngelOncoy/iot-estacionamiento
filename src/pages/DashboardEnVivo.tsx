import { useEffect, useState } from "react";
import Sidebar, { type SidebarPage } from "../components/Sidebar";
import Topbar from "../components/Topbar";

interface DashboardEnVivoProps {
  onNavigate: (page: SidebarPage) => void;
}

export default function DashboardEnVivo({ onNavigate }: DashboardEnVivoProps) {
  const [showToast, setShowToast] = useState(false);
  const [sensorPulse, setSensorPulse] = useState(false);

  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      setShowToast(true);

      const hideTimer = window.setTimeout(() => {
        setShowToast(false);
      }, 8000);

      return () => window.clearTimeout(hideTimer);
    }, 3000);

    return () => window.clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSensorPulse(true);

      window.setTimeout(() => {
        setSensorPulse(false);
      }, 200);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
      <div className="bg-background text-on-surface min-h-screen flex">
        <Sidebar activePage="dashboard" onNavigate={onNavigate} />

        <main className="flex-1 ml-[260px] flex flex-col min-h-screen">
          <Topbar />

          <div className="p-container-padding flex-1">
            <div className="mb-8 flex justify-between items-end">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Dashboard en Vivo
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Monitoreo de ocupación en tiempo real y dispositivos IoT.
                </p>
              </div>

              <div className="flex gap-3">
                <button className="bg-white border border-outline-variant text-on-surface px-4 py-2 rounded-lg font-label-md text-label-md flex items-center gap-2 hover:bg-surface-container-low transition-all">
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                  Exportar Reporte
                </button>

                <button className="bg-secondary text-on-secondary px-4 py-2 rounded-lg font-label-md text-label-md flex items-center gap-2 hover:opacity-90 transition-all shadow-sm">
                <span className="material-symbols-outlined text-[18px]">
                  refresh
                </span>
                  Actualizar
                </button>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-card-gap">
              <div className="col-span-12 lg:col-span-4 bg-white border border-outline-variant p-6 rounded-xl flex flex-col justify-between relative overflow-hidden group">
                <div className="relative z-10">
                  <h4 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-2">
                    Ocupación Actual
                  </h4>

                  <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-display-lg text-display-lg text-primary">
                    4 / 10
                  </span>
                    <span className="font-headline-sm text-headline-sm text-on-surface-variant">
                    Vehículos
                  </span>
                  </div>
                </div>

                <div className="flex items-center gap-6 mt-4">
                  <div className="circular-progress w-24 h-24 rounded-full flex items-center justify-center relative shadow-inner">
                  <span className="font-headline-sm text-headline-sm text-secondary">
                    40%
                  </span>
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between font-label-md text-[10px]">
                      <span className="text-on-surface-variant">DISPONIBLES</span>
                      <span className="text-green-600 font-bold">6</span>
                    </div>

                    <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 w-[60%]"></div>
                    </div>

                    <div className="flex justify-between font-label-md text-[10px] mt-2">
                      <span className="text-on-surface-variant">OCUPADOS</span>
                      <span className="text-secondary font-bold">4</span>
                    </div>

                    <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-secondary w-[40%]"></div>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-secondary/5 rounded-full group-hover:scale-125 transition-transform duration-700"></div>
              </div>

              <div className="col-span-6 lg:col-span-4 bg-white border border-outline-variant p-6 rounded-xl flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                      Sensores IoT
                    </h4>
                    <p className="font-headline-md text-headline-md text-primary mt-1">
                      Activo
                    </p>
                  </div>

                  <span
                      className={`material-symbols-outlined text-green-500 bg-green-50 p-2 rounded-lg transition-transform ${
                          sensorPulse ? "scale-110" : ""
                      }`}
                  >
                  sensors
                </span>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center gap-2 text-green-600 font-label-md">
                  <span className="material-symbols-outlined text-sm">
                    check_circle
                  </span>
                    <span>Sistema 100% Operativo</span>
                  </div>
                </div>
              </div>

              <div className="col-span-6 lg:col-span-4 bg-white border border-outline-variant p-6 rounded-xl flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                      Estadía Promedio
                    </h4>
                    <p className="font-headline-md text-headline-md text-primary mt-1">
                      58 min
                    </p>
                  </div>

                  <span className="material-symbols-outlined text-secondary bg-secondary-fixed p-2 rounded-lg">
                  schedule
                </span>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center gap-2 text-on-surface-variant font-label-md">
                  <span className="material-symbols-outlined text-sm">
                    trending_up
                  </span>
                    <span>+12% vs. ayer</span>
                  </div>
                </div>
              </div>

              <div className="col-span-12 bg-white border border-outline-variant rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-outline-variant bg-surface-bright flex justify-between items-center">
                  <h4 className="font-headline-sm text-headline-sm text-on-surface">
                    Vehículos Activos
                  </h4>

                  <div className="relative">
                    <input
                        className="pl-9 pr-4 py-1.5 border border-outline-variant rounded-lg text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
                        placeholder="Buscar por ID..."
                        type="text"
                    />
                    <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
                    search
                  </span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant">
                      <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant uppercase">
                        ID Tarjeta RFID
                      </th>
                      <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant uppercase">
                        Hora de Ingreso
                      </th>
                      <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant uppercase">
                        Tiempo Transcurrido
                      </th>
                      <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant uppercase">
                        Estado
                      </th>
                      <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant uppercase text-right">
                        Acciones
                      </th>
                    </tr>
                    </thead>

                    <tbody className="divide-y divide-outline-variant">
                    <tr className="hover:bg-surface-container transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-surface-variant flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-[18px]">
                              contactless
                            </span>
                          </div>
                          <span className="font-data-mono text-data-mono text-primary">
                            RFID-A001
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-body-md text-body-md text-on-surface">
                        09:15 AM
                      </td>
                      <td className="px-6 py-4 font-body-md text-body-md text-on-surface">
                        120 min
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700 border border-orange-200">
                          Alerta: Tiempo límite
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1 hover:bg-surface-container-highest rounded text-on-surface-variant transition-all opacity-0 group-hover:opacity-100">
                          <span className="material-symbols-outlined">
                            more_vert
                          </span>
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-surface-container transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-surface-variant flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-[18px]">
                              contactless
                            </span>
                          </div>
                          <span className="font-data-mono text-data-mono text-primary">
                            RFID-B212
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-body-md text-body-md text-on-surface">
                        10:30 AM
                      </td>
                      <td className="px-6 py-4 font-body-md text-body-md text-on-surface">
                        45 min
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                          A tiempo
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1 hover:bg-surface-container-highest rounded text-on-surface-variant transition-all opacity-0 group-hover:opacity-100">
                          <span className="material-symbols-outlined">
                            more_vert
                          </span>
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-surface-container transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-surface-variant flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-[18px]">
                              contactless
                            </span>
                          </div>
                          <span className="font-data-mono text-data-mono text-primary">
                            RFID-C776
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-body-md text-body-md text-on-surface">
                        11:05 AM
                      </td>
                      <td className="px-6 py-4 font-body-md text-body-md text-on-surface">
                        10 min
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                          A tiempo
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1 hover:bg-surface-container-highest rounded text-on-surface-variant transition-all opacity-0 group-hover:opacity-100">
                          <span className="material-symbols-outlined">
                            more_vert
                          </span>
                        </button>
                      </td>
                    </tr>
                    </tbody>
                  </table>
                </div>

                <div className="px-6 py-4 border-t border-outline-variant bg-surface-bright flex justify-between items-center font-label-md text-label-md text-on-surface-variant">
                  <span>Mostrando 3 de 4 vehículos activos</span>

                  <div className="flex gap-2">
                    <button
                        className="p-1 hover:text-primary transition-colors disabled:opacity-30"
                        disabled
                    >
                    <span className="material-symbols-outlined">
                      chevron_left
                    </span>
                    </button>

                    <button className="p-1 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">
                      chevron_right
                    </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
              className={`fixed bottom-6 right-6 bg-primary-container text-on-secondary-container px-6 py-4 rounded-lg shadow-xl flex items-center gap-4 transition-transform duration-500 z-50 ${
                  showToast ? "translate-y-0" : "translate-y-24"
              }`}
          >
          <span className="material-symbols-outlined text-green-400">
            info
          </span>

            <div>
              <p className="font-label-md text-label-md">
                Nuevo Ingreso Detectado
              </p>
              <p className="text-[10px] opacity-70">
                RFID-D990 entró en Slot 03 hace 2 segundos.
              </p>
            </div>

            <button
                className="ml-4 hover:opacity-70"
                onClick={() => setShowToast(false)}
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </main>
      </div>
  );
}