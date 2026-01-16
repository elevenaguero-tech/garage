
export type RolUsuario = 'OPERADOR' | 'ADMIN' | 'AUDITOR';
export type TipoTicket = 'ENTRADA' | 'SALIDA';
export type MetodoPago = 'EFECTIVO' | 'TRANSFERENCIA' | 'DEBITO' | 'CREDITO' | 'QR';

export type TipoCocheraAbono = 'FIJA' | 'MOVIL' | 'EXCLUSIVA';
export type UbicacionNivel = 'SS5' | 'SS4' | 'SS3' | 'SS2' | 'SS1' | 'SS0' | 'PB' | 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' | 'P7' | 'P8' | 'P9' | 'P10';
export type FacturaTipo = 'CC' | 'FINAL' | 'A';

export interface Usuario {
  id: string;
  username: string;
  password?: string;
  nombre: string;
  rol: RolUsuario;
  activo: boolean;
}

export interface Cliente {
  id: string;
  dni: string;
  nombre: string;
  apellido: string;
  celular: string;
  email: string;
  domicilio: string;
  localidad: string;
  domicilioTrabajo?: string;
  telParticular?: string;
  telEmergencia?: string;
  telTrabajo?: string;
}

export interface AbonoVehiculo {
  patente: string;
  marca: string;
  modelo: string;
  color: string;
  anio: string;
  companiaSeguro: string;
  tipoVehiculoId: string;
  fotos?: {
    seguro?: string;
    cedulaVerde?: string;
  };
}

export interface Abono {
  id: string;
  clienteId: string;
  tipo: TipoCocheraAbono;
  nivel?: UbicacionNivel;
  numeroCochera?: string;
  exclusiva: boolean;
  vehiculos: AbonoVehiculo[];
  metodoPago: MetodoPago;
  facturaTipo: FacturaTipo;
  fechaInicio: string;
  fechaFin: string;
  precioMensual: number;
  ultimoMesPago: string; // Formato YYYY-MM
  estado: 'VIGENTE' | 'VENCIDO' | 'SUSPENDIDO';
  fotos?: {
    dni?: string;
    seguro?: string;
    cedulaVerde?: string;
  };
}

export interface VehicleType {
  id: string;
  label: string;
  icon: string;
  color: string;
  active: boolean;
}

export interface Vehiculo {
  id: string;
  patente: string;
  tipoId: string;
  clienteId: string;
}

export interface Ticket {
  id: string;
  tipo: TipoTicket;
  vehiculoId: string;
  patenteSnapshot: string;
  timestamp: number;
  entradaTimestamp?: number;
  montoCalculado: number;
  metodoPago?: MetodoPago;
  referenciaEntradaId?: string;
  nroComprobante?: string;
}

export interface Pago {
  id: string;
  ticketId: string;
  monto: number;
  metodo: MetodoPago;
  timestamp: number;
  nroComprobante?: string;
}

export interface PrecioItem {
  vehicleTypeId: string;
  min5: number;
  hora: number;
  mediaEstadia: number;
  estadia: number;
  mensualMovil: number;
  mensualFija: number;
  mensualExclusiva: number;
}

export interface PrecioCatalogo {
  id: string;
  nombre: string;
  vigenteDesde: string;
  items: PrecioItem[];
  metodoPago: 'EFECTIVO' | 'BANCARIO';
}

export interface CierreParcial {
  id: string;
  monto: number;
  nombre: string;
  comentarios: string;
  operador: string;
  timestamp: number;
  nroComprobante?: string;
}

export interface CierreCaja {
  id: string;
  montoCalculado: number;
  totalEnCaja: number;
  dejoEnCaja: number;
  comentarios: string;
  operador: string;
  timestamp: number;
  nroComprobante?: string;
}

export interface Incidente {
  id: string;
  patente: string;
  descripcion: string;
  operador: string;
  timestamp: number;
}

export interface AuditoriaAccion {
  id: string;
  actor: string;
  accion: string;
  entidad: string;
  entidadId: string;
  detalle: string;
  timestamp: number;
}

export enum AppTab {
  OPERACIONES = 'operaciones',
  ABONOS = 'abonos',
  SCANNER = 'scanner',
  MECANICO = 'mecanico',
  ADMIN_WEB = 'admin_web'
}

export interface DiagnosticResult {
  partName: string;
  status: 'good' | 'warning' | 'critical' | 'unknown';
  observation: string;
  recommendation: string;
  estimatedCostRange?: string;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: number;
  groundingLinks?: { title: string; uri: string }[];
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  nickname: string;
  odometer: number;
  image?: string;
}

export interface MaintenanceRecord {
  id: string;
  vehicleId: string;
  date: string;
  service: string;
  cost: number;
  notes: string;
  mileage: number;
}
