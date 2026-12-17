export interface Municao {
  id: number;
  nome: string;
  sku: string;
  preco: number;
  calibre: { id: number; nome: string };
}
