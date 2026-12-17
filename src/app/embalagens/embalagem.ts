import { Lote } from '../lotes/lote';

export interface Embalagem {
  id: number;
  codigo: string;
  statusMunicao: string;
  dataEntrada: string | null;
  dataSaida: string | null;
  lote: Lote;
}
