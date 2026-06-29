import Sidebar, { type SidebarPage } from "../components/Sidebar";
import Topbar from "../components/Topbar";

interface HistorialPagosProps {
    onNavigate: (page: SidebarPage) => void;
}

export default function HistorialPagos({ onNavigate }: HistorialPagosProps) {
    return (
        <div className="bg-background text-on-surface min-h-screen flex">
            <Sidebar activePage="historial" onNavigate={onNavigate} />

            <main className="flex-1 ml-[260px] flex flex-col min-h-screen">
                <Topbar userInitials="JD" />

                <div className="p-container-padding flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-card-gap mb-8">
                        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg flex flex-col gap-2 hover:shadow-md transition-all">
                            <div className="flex justify-between items-start">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Total Recaudado Hoy
                </span>
                                <span className="material-symbols-outlined text-secondary">
                  payments
                </span>
                            </div>

                            <div className="flex items-baseline gap-2">
                <span className="font-display-lg text-display-lg text-on-surface">
                  S/. 450.00
                </span>
                            </div>

                            <div className="flex items-center gap-1 text-[11px] text-secondary font-semibold">
                <span className="material-symbols-outlined text-[14px]">
                  trending_up
                </span>
                                <span>12% vs ayer</span>
                            </div>
                        </div>

                        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg flex flex-col gap-2 hover:shadow-md transition-all">
                            <div className="flex justify-between items-start">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Vehículos Procesados
                </span>
                                <span className="material-symbols-outlined text-secondary">
                  directions_car
                </span>
                            </div>

                            <div className="flex items-baseline gap-2">
                <span className="font-display-lg text-display-lg text-on-surface">
                  28
                </span>
                            </div>

                            <div className="flex items-center gap-1 text-[11px] text-secondary font-semibold">
                <span className="material-symbols-outlined text-[14px]">
                  check_circle
                </span>
                                <span>Flujo estable</span>
                            </div>
                        </div>

                        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg flex flex-col gap-2 hover:shadow-md transition-all">
                            <div className="flex justify-between items-start">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Promedio de Retraso
                </span>
                                <span className="material-symbols-outlined text-error">
                  schedule
                </span>
                            </div>

                            <div className="flex items-baseline gap-2">
                <span className="font-display-lg text-display-lg text-on-surface">
                  8.5 min
                </span>
                            </div>

                            <div className="flex items-center gap-1 text-[11px] text-error font-semibold">
                <span className="material-symbols-outlined text-[14px]">
                  warning
                </span>
                                <span>+1.2 min de incremento</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
                        <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
                            <h3 className="font-headline-sm text-headline-sm text-on-surface">
                                Historial de Transacciones
                            </h3>

                            <div className="flex gap-2">
                                <button className="flex items-center gap-2 px-3 py-1.5 border border-outline-variant rounded bg-surface-container-lowest font-label-md text-label-md hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    filter_list
                  </span>
                                    Filtrar
                                </button>

                                <button className="flex items-center gap-2 px-3 py-1.5 border border-outline-variant rounded bg-surface-container-lowest font-label-md text-label-md hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    download
                  </span>
                                    Exportar CSV
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-surface-container-low/50">
                                <tr>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        ID Tarjeta
                                    </th>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        Hora Ingreso
                                    </th>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        Hora Salida
                                    </th>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        Min. Permitidos
                                    </th>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        Min. Excedidos
                                    </th>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        Monto (S/.)
                                    </th>
                                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                                        Estado
                                    </th>
                                </tr>
                                </thead>

                                <tbody className="divide-y divide-outline-variant">
                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono font-bold text-primary">
                                        RFID-X99
                                    </td>
                                    <td className="px-6 py-4 text-body-md">08:00</td>
                                    <td className="px-6 py-4 text-body-md">10:00</td>
                                    <td className="px-6 py-4 text-body-md">120</td>
                                    <td className="px-6 py-4 text-body-md">0</td>
                                    <td className="px-6 py-4 font-bold text-body-md">
                                        S/. 10.00
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        A tiempo
                      </span>
                                    </td>
                                </tr>

                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono font-bold text-primary">
                                        RFID-Y22
                                    </td>
                                    <td className="px-6 py-4 text-body-md">09:00</td>
                                    <td className="px-6 py-4 text-body-md">11:30</td>
                                    <td className="px-6 py-4 text-body-md">120</td>
                                    <td className="px-6 py-4 text-error font-semibold text-body-md">
                                        30
                                    </td>
                                    <td className="px-6 py-4 font-bold text-body-md">
                                        S/. 15.00
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                        Penalizado
                      </span>
                                    </td>
                                </tr>

                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono font-bold text-primary">
                                        RFID-A45
                                    </td>
                                    <td className="px-6 py-4 text-body-md">10:15</td>
                                    <td className="px-6 py-4 text-body-md">11:00</td>
                                    <td className="px-6 py-4 text-body-md">120</td>
                                    <td className="px-6 py-4 text-body-md">0</td>
                                    <td className="px-6 py-4 font-bold text-body-md">
                                        S/. 5.00
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        A tiempo
                      </span>
                                    </td>
                                </tr>

                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono font-bold text-primary">
                                        RFID-B88
                                    </td>
                                    <td className="px-6 py-4 text-body-md">11:00</td>
                                    <td className="px-6 py-4 text-body-md">13:45</td>
                                    <td className="px-6 py-4 text-body-md">120</td>
                                    <td className="px-6 py-4 text-error font-semibold text-body-md">
                                        45
                                    </td>
                                    <td className="px-6 py-4 font-bold text-body-md">
                                        S/. 20.00
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                        Penalizado
                      </span>
                                    </td>
                                </tr>

                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-4 font-data-mono text-data-mono font-bold text-primary">
                                        RFID-C12
                                    </td>
                                    <td className="px-6 py-4 text-body-md">12:30</td>
                                    <td className="px-6 py-4 text-body-md">14:15</td>
                                    <td className="px-6 py-4 text-body-md">120</td>
                                    <td className="px-6 py-4 text-body-md">0</td>
                                    <td className="px-6 py-4 font-bold text-body-md">
                                        S/. 10.00
                                    </td>
                                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        A tiempo
                      </span>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="p-4 bg-surface-container-low flex items-center justify-between border-t border-outline-variant">
              <span className="text-label-md text-on-surface-variant">
                Mostrando 5 de 28 resultados
              </span>

                            <div className="flex gap-2">
                                <button
                                    className="p-1.5 border border-outline-variant rounded bg-surface-container-lowest disabled:opacity-50"
                                    disabled
                                >
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_left
                  </span>
                                </button>

                                <button className="p-1.5 border border-outline-variant rounded bg-surface-container-lowest hover:bg-surface-container-high">
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_right
                  </span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-card-gap">
                        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6">
                            <h4 className="font-headline-sm text-headline-sm mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">
                  bar_chart
                </span>
                                Distribución Horaria de Ingresos
                            </h4>

                            <div className="h-64 flex items-end gap-2 px-2 relative">
                                <div className="flex-1 bg-secondary/20 h-[30%] rounded-t transition-all hover:bg-secondary cursor-pointer relative group">
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        S/ 45
                                    </div>
                                </div>

                                <div className="flex-1 bg-secondary/20 h-[50%] rounded-t transition-all hover:bg-secondary cursor-pointer relative group">
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        S/ 80
                                    </div>
                                </div>

                                <div className="flex-1 bg-secondary/20 h-[80%] rounded-t transition-all hover:bg-secondary cursor-pointer relative group">
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        S/ 120
                                    </div>
                                </div>

                                <div className="flex-1 bg-secondary/20 h-[45%] rounded-t transition-all hover:bg-secondary cursor-pointer relative group">
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        S/ 70
                                    </div>
                                </div>

                                <div className="flex-1 bg-secondary h-[100%] rounded-t transition-all cursor-pointer relative group">
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        S/ 135
                                    </div>
                                </div>

                                <div className="flex-1 bg-secondary/20 h-[65%] rounded-t transition-all hover:bg-secondary cursor-pointer relative group">
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        S/ 90
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between mt-4 text-[11px] text-on-surface-variant font-medium px-2">
                                <span>08:00</span>
                                <span>10:00</span>
                                <span>12:00</span>
                                <span>14:00</span>
                                <span>16:00</span>
                                <span>18:00</span>
                            </div>
                        </div>

                        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 overflow-hidden relative">
                            <h4 className="font-headline-sm text-headline-sm mb-4">
                                Métricas de Ocupación
                            </h4>

                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <p className="text-display-lg font-display-lg text-secondary">
                                        78%
                                    </p>
                                    <p className="text-label-md text-on-surface-variant">
                                        Capacidad Utilizada
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="text-headline-sm font-semibold">156 / 200</p>
                                    <p className="text-label-md text-on-surface-variant">
                                        Espacios Disponibles
                                    </p>
                                </div>
                            </div>

                            <div className="w-full bg-surface-container-high h-4 rounded-full overflow-hidden">
                                <div className="h-full bg-secondary w-[78%] transition-all duration-1000 ease-out"></div>
                            </div>

                            <div className="mt-8 space-y-4">
                                <div className="flex justify-between items-center text-body-md">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    Flujo Libre (0-120 min)
                  </span>
                                    <span className="font-bold">65%</span>
                                </div>

                                <div className="flex justify-between items-center text-body-md">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                    Sobretiempo (120-150 min)
                  </span>
                                    <span className="font-bold">22%</span>
                                </div>

                                <div className="flex justify-between items-center text-body-md">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    Crítico (&gt;150 min)
                  </span>
                                    <span className="font-bold">13%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}