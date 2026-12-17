import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';
import { Municao } from './municao';

export interface MunicaoCreate {
  nome: string;
  sku: string;
  preco: number;
  quantidade: number;
  calibreId: number;
}

export interface MunicaoUpdate {
  id: number;
  nome: string;
  sku: string;
  preco: number;
  calibreId: number;
}

@Service()
export class MunicaoService {
  private readonly apiURL = environment.endpoints.municao;
  private readonly http = inject(HttpClient);

  listar(): Observable<Municao[]> {
    return this.http.get<Municao[]>(this.apiURL);
  }

  criar(dados: MunicaoCreate): Observable<Municao> {
    return this.http.post<Municao>(this.apiURL, dados);
  }

  atualizar(dados: MunicaoUpdate): Observable<Municao> {
    return this.http.put<Municao>(this.apiURL, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
}
