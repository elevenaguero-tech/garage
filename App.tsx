
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import { AppTab, Vehiculo, Ticket, Pago, PrecioCatalogo, AuditoriaAccion, VehicleType, CierreParcial, CierreCaja, PrecioItem, Abono, Cliente, Usuario } from './types';
import Sidebar from './components/Sidebar';
import OperacionesView from './components/OperacionesView';
import DiagnoseView from './components/DiagnoseView';
import MechanicChat from './components/MechanicChat';
import AdminWebView from './components/AdminWebView';
import AbonosView from './components/AbonosView';

const STORAGE_KEYS = {
  VEHICULOS: 'GARAGE_IA_V1_VEHICULOS',
  TICKETS: 'GARAGE_IA_V1_TICKETS',
  PAGOS: 'GARAGE_IA_V1_PAGOS',
  TYPES: 'GARAGE_IA_V1_TYPES',
  CATALOGOS: 'GARAGE_IA_V1_PRECIOS',
  AUDITORIA: 'GARAGE_IA_V1_AUDITORIA',
  CONFIG: 'GARAGE_IA_V1_CONFIG',
  CIERRES_PARCIALES: 'GARAGE_IA_V1_CIERRES_PARCIALES',
  CIERRES_CAJA: 'GARAGE_IA_V1_CIERRES_CAJA',
  ABONOS: 'GARAGE_IA_V1_ABONOS',
  CLIENTES: 'GARAGE_IA_V1_CLIENTES',
  USUARIOS: 'GARAGE_IA_V1_USUARIOS',
  COUNTERS: 'GARAGE_IA_V1_COUNTERS'
};

const INITIAL_VEHICLE_TYPES: VehicleType[] = [
  { id: 'type-1', label: 'Auto', icon: 'fa-car', color: '#f59e0b', active: true },
  { id: 'type-2', label: 'Camioneta', icon: 'fa-truck-pickup', color: '#3b82f6', active: true },
  { id: 'type-3', label: 'Moto', icon: 'fa-motorcycle', color: '#10b981', active: true },
  { id: 'type-4', label: 'Bicicleta', icon: 'fa-bicycle', color: '#ec4899', active: true },
];

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.OPERACIONES);
  const [isReady, setIsReady] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  // Usuarios y Sesión
  const [usuarios, setUsuarios] = useState<Usuario[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.USUARIOS);
    if (stored) return JSON.parse(stored);
    return [
      { id: 'u-1', username: 'admin', nombre: 'Administrador Maestro', rol: 'ADMIN', activo: true },
      { id: 'u-2', username: 'operador1', nombre: 'Juan Operador', rol: 'OPERADOR', activo: true }
    ];
  });
  const [currentUser, setCurrentUser] = useState<Usuario | null>(() => {
    const session = sessionStorage.getItem('GARAGE_SESSION');
    return session ? JSON.parse(session) : null;
  });

  const notify = useCallback((message: string, type: 'error' | 'success' | 'warning' = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 5000);
  }, []);

  const loadData = <T,>(key: string, defaultValue: T): T => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  };

  const [vehicleTypes, setVehicleTypes] = useState<VehicleType[]>(() => loadData(STORAGE_KEYS.TYPES, INITIAL_VEHICLE_TYPES));
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>(() => loadData(STORAGE_KEYS.VEHICULOS, []));
  const [tickets, setTickets] = useState<Ticket[]>(() => loadData(STORAGE_KEYS.TICKETS, []));
  const [pagos, setPagos] = useState<Pago[]>(() => loadData(STORAGE_KEYS.PAGOS, []));
  const [abonos, setAbonos] = useState<Abono[]>(() => loadData(STORAGE_KEYS.ABONOS, []));
  const [clientes, setClientes] = useState<Cliente[]>(() => loadData(STORAGE_KEYS.CLIENTES, []));
  const [cierresParciales, setCierresParciales] = useState<CierreParcial[]>(() => loadData(STORAGE_KEYS.CIERRES_PARCIALES, []));
  const [cierresCaja, setCierresCaja] = useState<CierreCaja[]>(() => loadData(STORAGE_KEYS.CIERRES_CAJA, []));
  const [catalogos, setCatalogos] = useState<PrecioCatalogo[]>(() => loadData(STORAGE_KEYS.CATALOGOS, []));
  const [auditoria, setAuditoria] = useState<AuditoriaAccion[]>(() => loadData(STORAGE_KEYS.AUDITORIA, []));
  const [toleranciaMinutos, setToleranciaMinutos] = useState<number>(() => loadData(STORAGE_KEYS.CONFIG, { toleranciaMinutos: 0 }).toleranciaMinutos);

  // Contadores Maestros
  const [counters, setCounters] = useState(() => loadData(STORAGE_KEYS.COUNTERS, { cobro: 0, ingreso: 0, retiro: 0, cierre: 0 }));

  // Generación de Datos Demo
  useEffect(() => {
    if (vehiculos.length === 0 && tickets.length === 0) {
      const demoClientes: Cliente[] = [
        { id: 'cl-1', dni: '20444555', nombre: 'Ricardo', apellido: 'Pérez', celular: '1122334455', email: 'ricardo@mail.com', domicilio: 'Av. Siempre Viva 742', localidad: 'CABA' },
        { id: 'cl-2', dni: '30888999', nombre: 'Marta', apellido: 'Gómez', celular: '1199887766', email: 'marta@mail.com', domicilio: 'Florida 100', localidad: 'CABA' }
      ];
      const demoVehiculos: Vehiculo[] = [
        { id: 'v-1', patente: 'AB123CD', tipoId: 'type-1', clienteId: 'cl-1' },
        { id: 'v-2', patente: 'MOT444', tipoId: 'type-3', clienteId: 'cl-2' },
        { id: 'v-3', patente: 'DEMO99', tipoId: 'type-2', clienteId: '0' }
      ];
      const demoTickets: Ticket[] = [
        { id: 'T-1', tipo: 'ENTRADA', vehiculoId: 'v-3', patenteSnapshot: 'DEMO99', timestamp: Date.now() - 3600000 * 2, montoCalculado: 0, nroComprobante: 'I-0000' }
      ];
      setClientes(demoClientes);
      setVehiculos(demoVehiculos);
      setTickets(demoTickets);

      if (catalogos.length === 0) {
        const createItems = (base: number): PrecioItem[] => INITIAL_VEHICLE_TYPES.map(t => ({
          vehicleTypeId: t.id, min5: base/12, hora: base, mediaEstadia: base*4, estadia: base*8, mensualMovil: base*30, mensualFija: base*40, mensualExclusiva: base*60
        }));
        setCatalogos([
          { id: 'cat-ef', nombre: 'Efectivo', vigenteDesde: new Date().toISOString(), metodoPago: 'EFECTIVO', items: createItems(1200) },
          { id: 'cat-ba', nombre: 'Bancario', vigenteDesde: new Date().toISOString(), metodoPago: 'BANCARIO', items: createItems(1500) }
        ]);
      }
    }
    setIsReady(true);
  }, []);

  // Persistencia
  useEffect(() => {
    if (!isReady) return;
    localStorage.setItem(STORAGE_KEYS.VEHICULOS, JSON.stringify(vehiculos));
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
    localStorage.setItem(STORAGE_KEYS.PAGOS, JSON.stringify(pagos));
    localStorage.setItem(STORAGE_KEYS.TYPES, JSON.stringify(vehicleTypes));
    localStorage.setItem(STORAGE_KEYS.CATALOGOS, JSON.stringify(catalogos));
    localStorage.setItem(STORAGE_KEYS.AUDITORIA, JSON.stringify(auditoria));
    localStorage.setItem(STORAGE_KEYS.CIERRES_PARCIALES, JSON.stringify(cierresParciales));
    localStorage.setItem(STORAGE_KEYS.CIERRES_CAJA, JSON.stringify(cierresCaja));
    localStorage.setItem(STORAGE_KEYS.ABONOS, JSON.stringify(abonos));
    localStorage.setItem(STORAGE_KEYS.CLIENTES, JSON.stringify(clientes));
    localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify(usuarios));
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify({ toleranciaMinutos }));
    localStorage.setItem(STORAGE_KEYS.COUNTERS, JSON.stringify(counters));
  }, [isReady, vehiculos, tickets, pagos, vehicleTypes, catalogos, auditoria, cierresParciales, cierresCaja, abonos, clientes, usuarios, toleranciaMinutos, counters]);

  const registrarAuditoria = (accion: string, detalle: string) => {
    const nuevo: AuditoriaAccion = { id: `aud-${Date.now()}`, actor: currentUser?.nombre || 'SISTEMA', accion, entidad: 'GLOBAL', entidadId: '0', detalle, timestamp: Date.now() };
    setAuditoria(prev => [nuevo, ...prev]);
  };

  const handleLogin = (u: Usuario) => {
    setCurrentUser(u);
    sessionStorage.setItem('GARAGE_SESSION', JSON.stringify(u));
    notify(`Bienvenido, ${u.nombre}`, "success");
  };

  const logout = () => {
    if (confirm("¿Cerrar sesión actual?")) {
      setCurrentUser(null);
      sessionStorage.removeItem('GARAGE_SESSION');
      notify("Sesión finalizada", "warning");
    }
  };

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-950 p-6">
        <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-[2.5rem] w-full max-w-md shadow-2xl space-y-8 text-center">
          <div className="w-20 h-20 bg-amber-500 rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-amber-500/20">
             <i className="fas fa-key text-zinc-950 text-3xl"></i>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Acceso al Sistema</h2>
            <p className="text-zinc-500 text-sm mt-2">Seleccione su perfil de operador</p>
          </div>
          <div className="space-y-3">
             {usuarios.map(u => (
               <button key={u.id} onClick={() => handleLogin(u)} className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-2xl hover:border-amber-500 hover:bg-zinc-900 transition-all flex justify-between items-center group">
                 <div className="text-left">
                   <p className="font-bold text-white group-hover:text-amber-500 transition-colors">{u.nombre}</p>
                   <p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">{u.rol}</p>
                 </div>
                 <i className="fas fa-chevron-right text-zinc-800 group-hover:text-amber-500 transition-colors"></i>
               </button>
             ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-zinc-950 text-zinc-100 overflow-hidden relative">
      <div className="fixed top-6 right-6 z-[999] flex flex-col gap-3 w-80 pointer-events-none">
        {notifications.map(n => (
          <div key={n.id} className={`pointer-events-auto flex items-center gap-4 p-4 rounded-2xl border shadow-2xl animate-in slide-in-from-right duration-300 ${
            n.type === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-500' :
            n.type === 'warning' ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' :
            'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
          }`}>
            <i className={`fas ${n.type === 'error' ? 'fa-circle-xmark' : n.type === 'warning' ? 'fa-triangle-exclamation' : 'fa-circle-check'} text-lg`}></i>
            <p className="text-xs font-bold flex-1 leading-tight">{n.message}</p>
          </div>
        ))}
      </div>

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={currentUser} onLogout={logout} />
      
      <main className="flex-1 h-screen overflow-y-auto">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {activeTab === AppTab.OPERACIONES && (
            <OperacionesView 
              tickets={tickets} setTickets={setTickets} 
              vehiculos={vehiculos} setVehiculos={setVehiculos}
              catalogos={catalogos} toleranciaMinutos={toleranciaMinutos}
              vehicleTypes={vehicleTypes} setCierresParciales={setCierresParciales}
              setCierresCaja={setCierresCaja} registrarAuditoria={registrarAuditoria}
              abonos={abonos} setAbonos={setAbonos}
              clientes={clientes} setClientes={setClientes} notify={notify}
              counters={counters} setCounters={setCounters} currentUser={currentUser}
            />
          )}
          {activeTab === AppTab.ABONOS && (
            <AbonosView abonos={abonos} setAbonos={setAbonos} clientes={clientes} setClientes={setClientes} vehicleTypes={vehicleTypes} catalogos={catalogos} vehiculos={vehiculos} />
          )}
          {activeTab === AppTab.SCANNER && <DiagnoseView />}
          {activeTab === AppTab.MECANICO && <MechanicChat />}
          {activeTab === AppTab.ADMIN_WEB && currentUser.rol === 'ADMIN' && (
            <AdminWebView 
              vehiculos={vehiculos} tickets={tickets} pagos={pagos} abonos={abonos} setAbonos={setAbonos}
              clientes={clientes} setClientes={setClientes} vehicleTypes={vehicleTypes} setVehicleTypes={setVehicleTypes}
              catalogos={catalogos} setCatalogos={setCatalogos} auditoria={auditoria} registrarAuditoria={registrarAuditoria}
              importarDatos={(d) => {}} toleranciaMinutos={toleranciaMinutos} setToleranciaMinutos={setToleranciaMinutos}
              cierresParciales={cierresParciales} cierresCaja={cierresCaja} usuarios={usuarios} setUsuarios={setUsuarios}
            />
          )}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => <Router><AppContent /></Router>;
export default App;
