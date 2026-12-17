import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';
import { Arma, ArmaPayload } from './arma';

@Service()
export class ArmaService {
  private readonly apiURL = environment.endpoints.armas;
  private readonly http = inject(HttpClient);

  listar(): Observable<Arma[]> {
    return this.http.get<Arma[]>(this.apiURL);
  }

  criar(dados: ArmaPayload): Observable<Arma> {
    return this.http.post<Arma>(this.apiURL, dados);
  }

  atualizar(dados: ArmaPayload): Observable<Arma> {
    return this.http.put<Arma>(this.apiURL, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
}
