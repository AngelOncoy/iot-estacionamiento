import Sidebar, { type SidebarPage } from "../components/Sidebar";
import Topbar from "../components/Topbar";

interface LogsAuditoriaProps {
    onNavigate: (page: SidebarPage) => void;
}

export default function LogsAuditoria({ onNavigate }: LogsAuditoriaProps) {
    return (
        <div className="bg-background text-on-surface min-h-screen flex">
            <Sidebar activePage="logs" onNavigate={onNavigate} />

            <main className="flex-1 ml-[260px] flex flex-col min-h-screen">
                <Topbar />

                <div className="p-container-padding flex-1 overflow-y-auto">
                    <div className="flex items-end justify-between mb-8">
                        <div>
                            <h3 className="font-headline-md text-headline-md text-on-surface">
                                Logs de Auditoría
                            </h3>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                                Registro técnico de eventos críticos y actividad de hardware en tiempo real.
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg font-label-md text-label-md hover:bg-surface-container-high transition-all active:scale-95">
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                                Exportar Logs
                            </button>

                            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:opacity-90 transition-all active:scale-95">
                <span className="material-symbols-outlined text-[18px]">
                  refresh
                </span>
                                Actualizar
                            </button>
                        </div>
                    </div>

                    <div className="bg-surface border border-outline-variant overflow-hidden rounded-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-surface-container-low border-b border-outline-variant">
                                <tr>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        Fecha y Hora
                                    </th>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        Tipo de Evento
                                    </th>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        Descripción
                                    </th>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        Severidad
                                    </th>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">
                                        Acción
                                    </th>
                                </tr>
                                </thead>

                                <tbody className="divide-y divide-outline-variant/50">
                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono text-on-surface">
                                        2023-10-27 14:20
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md font-medium text-on-surface">
                                        Hardware
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">
                                        Intento de duplicación de tarjeta - Terminal Acceso Norte
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                        Crítico
                      </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-secondary hover:underline font-label-md text-label-md">
                                            Detalles
                                        </button>
                                    </td>
                                </tr>

                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono text-on-surface">
                                        2023-10-27 13:05
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md font-medium text-on-surface">
                                        Sensor
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">
                                        Lectura RFID débil en antena 2 - Sector B5
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
                        Advertencia
                      </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-secondary hover:underline font-label-md text-label-md">
                                            Detalles
                                        </button>
                                    </td>
                                </tr>

                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono text-on-surface">
                                        2023-10-27 12:45
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md font-medium text-on-surface">
                                        Sistema
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">
                                        Reinicio automático de controlador - Gateway principal
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                        Info
                      </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-secondary hover:underline font-label-md text-label-md">
                                            Detalles
                                        </button>
                                    </td>
                                </tr>

                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono text-on-surface">
                                        2023-10-27 11:30
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md font-medium text-on-surface">
                                        Comunicación
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">
                                        Latencia alta detectada en red Mesh local
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
                        Advertencia
                      </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-secondary hover:underline font-label-md text-label-md">
                                            Detalles
                                        </button>
                                    </td>
                                </tr>

                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono text-on-surface">
                                        2023-10-27 10:15
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md font-medium text-on-surface">
                                        Hardware
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">
                                        Cambio de batería en sensor inalámbrico - Nodo 442
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                        Info
                      </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-secondary hover:underline font-label-md text-label-md">
                                            Detalles
                                        </button>
                                    </td>
                                </tr>

                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono text-on-surface">
                                        2023-10-27 09:02
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md font-medium text-on-surface">
                                        Seguridad
                                    </td>
                                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">
                                        Fallo de autenticación múltiple desde IP desconocida
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                        Crítico
                      </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-secondary hover:underline font-label-md text-label-md">
                                            Detalles
                                        </button>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex items-center justify-between">
                            <p className="font-label-md text-label-md text-on-surface-variant">
                                Mostrando 1 a 6 de 1,248 registros
                            </p>

                            <div className="flex gap-2">
                                <button className="p-2 border border-outline-variant rounded hover:bg-surface-container-high transition-all">
                  <span className="material-symbols-outlined text-[18px]">
                    chevron_left
                  </span>
                                </button>

                                <button className="px-3 py-1 bg-primary text-on-primary rounded font-label-md text-label-md">
                                    1
                                </button>

                                <button className="px-3 py-1 border border-outline-variant rounded font-label-md text-label-md hover:bg-surface-container-high">
                                    2
                                </button>

                                <button className="px-3 py-1 border border-outline-variant rounded font-label-md text-label-md hover:bg-surface-container-high">
                                    3
                                </button>

                                <button className="p-2 border border-outline-variant rounded hover:bg-surface-container-high transition-all">
                  <span className="material-symbols-outlined text-[18px]">
                    chevron_right
                  </span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-12 gap-card-gap">
                        <div className="col-span-12 md:col-span-4 bg-surface border border-outline-variant p-6 rounded-xl">
                            <div className="flex justify-between items-start mb-4">
                <span className="material-symbols-outlined text-error p-2 bg-red-50 rounded-lg">
                  warning
                </span>

                                <span className="text-error font-label-md text-label-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">
                    trending_up
                  </span>
                  +12%
                </span>
                            </div>

                            <h4 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                Eventos Críticos (24h)
                            </h4>

                            <p className="font-display-lg text-display-lg text-on-surface mt-2">
                                14
                            </p>
                        </div>

                        <div className="col-span-12 md:col-span-4 bg-surface border border-outline-variant p-6 rounded-xl">
                            <div className="flex justify-between items-start mb-4">
                <span className="material-symbols-outlined text-secondary p-2 bg-blue-50 rounded-lg">
                  dns
                </span>

                                <span className="text-green-600 font-label-md text-label-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">
                    check_circle
                  </span>
                  Estable
                </span>
                            </div>

                            <h4 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                Uptime Gateways
                            </h4>

                            <p className="font-display-lg text-display-lg text-on-surface mt-2">
                                99.98%
                            </p>
                        </div>

                        <div className="col-span-12 md:col-span-4 bg-surface border border-outline-variant p-6 rounded-xl overflow-hidden relative">
                            <div
                                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                                style={{
                                    backgroundImage:
                                        "radial-gradient(#000 1px, transparent 1px)",
                                    backgroundSize: "10px 10px",
                                }}
                            ></div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-4">
                  <span className="material-symbols-outlined text-on-surface-variant p-2 bg-surface-container-high rounded-lg">
                    history
                  </span>
                                </div>

                                <h4 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                    Tiempo de Respuesta Promedio
                                </h4>

                                <p className="font-display-lg text-display-lg text-on-surface mt-2">
                                    42ms
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}