export interface Arma {
  id: number;
  localRegistroArma: string;
  numeroCraf: string;
  numeroSerie: string;
  numeroCano: string;
  modelo: string;
  tipoAlmaArma: string;
  tipoUsoArma: string;
  numeroRaias: number;
  sentidoRaiasArma: string | null;
  calibre: { id: number; nome: string };
  marca: { id: number; nome: string };
}

export interface ArmaPayload {
  id?: number;
  localRegistroArma: string;
  numeroCraf: string;
  numeroSerie: string;
  numeroCano: string;
  modelo: string;
  calibreId: number;
  marcaId: number;
  tipoAlmaArma: string;
  tipoUsoArma: string;
  numeroRaias: number;
  sentidoRaiasArma: string | null;
  vencimentoIndeterminado: boolean;
  dataVencimentoCraf: string | null;
}
