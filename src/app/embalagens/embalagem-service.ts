import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';
import { Embalagem } from './embalagem';

export interface EmbalagemCreate {
  codigo: string;
  idLote: number;
  statusMunicao: string;
  dataEntrada: string | null;
}

export interface EmbalagemUpdate extends EmbalagemCreate {
  id: number;
  dataSaida: string | null;
}

@Service()
export class EmbalagemService {
  private readonly apiURL = environment.endpoints.embalagem;
  private readonly http = inject(HttpClient);

  listar(): Observable<Embalagem[]> {
    return this.http.get<Embalagem[]>(this.apiURL);
  }

  criar(dados: EmbalagemCreate): Observable<Embalagem> {
    return this.http.post<Embalagem>(this.apiURL, dados);
  }

  atualizar(dados: EmbalagemUpdate): Observable<Embalagem> {
    return this.http.put<Embalagem>(this.apiURL, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
}
