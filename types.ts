export enum Group {
  II = 'Grupo II',
  III = 'Grupo III'
}

export enum Band {
  I = 'Banda I',
  II = 'Banda II',
  III = 'Banda III'
}

export enum Turnicidad {
  NONE = 'Sin Turnicidad',
  A = 'Turnicidad A',
  B = 'Turnicidad B',
  C = 'Turnicidad C'
}

export enum Residencia {
  NONE = 'Sin Residencia',
  PALMA = 'Palma de Mallorca',
  RESTO_BALEARES = 'Resto Islas Baleares',
  CANARIAS_CAPITALES = 'Las Palmas / S.C. Tenerife',
  RESTO_CANARIAS = 'Resto Islas Canarias',
  CEUTA_MELILLA = 'Ceuta y Melilla'
}

export interface LevelData {
  level: number;
  salaryBase: number; // Annual
}

export interface BandData {
  bandValue: number; // Annual fixed for the band
  levels: LevelData[];
}

export interface GroupData {
  bands: Record<string, BandData>;
  trienios: Record<number, { tier1: number; tier2: number }>; // Level -> { 1-5 Rate, 6+ Rate }
  turnicidad: Record<string, Record<number, number>>; // Type -> Level -> Annual Amount
  irregularidad: Record<string, Record<number, number>>; // Band -> Level -> Annual Amount
  jornadaPartida: Record<string, Record<number, number>>; // Band -> Level -> Annual Amount
  especialResponsabilidad: Record<string, Record<number, number>>; // Band -> Level -> Annual Amount
  residencia: Record<string, Record<number, number>>; // Location -> Level -> Annual Amount
  trieniosResidencia: Record<string, Record<number, number>>; // Location -> Level -> Annual Amount per Trienio
}

export interface SalaryTables {
  [key: string]: GroupData;
}

export interface CalculationResult {
  baseArrears: number;
  trieniosArrears: number;
  turnicidadArrears: number;
  irregularidadArrears: number;
  jornadaPartidaArrears: number;
  especialResponsabilidadArrears: number;
  residenciaArrears: number;
  trieniosResidenciaArrears: number;
  totalArrears: number;
  totalAnnual2025: number;
}