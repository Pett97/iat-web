import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';
import { Lote } from './lote';

export interface LotePayload {
  codigo: string;
  produtoId: number | null;
}

export interface LoteUpdate extends LotePayload {
  loteId: number;
}

@Service()
export class LoteService {
  private readonly apiURL = environment.endpoints.lote;
  private readonly http = inject(HttpClient);

  listar(): Observable<Lote[]> {
    return this.http.get<Lote[]>(this.apiURL);
  }

  criar(dados: { codigo: string; produtoId: number }): Observable<Lote> {
    return this.http.post<Lote>(this.apiURL, dados);
  }

  atualizar(dados: LoteUpdate): Observable<Lote> {
    return this.http.put<Lote>(this.apiURL, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
}
