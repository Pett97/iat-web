import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';
import { Marca } from './marca';

@Service()
export class MarcaService {
  private readonly apiURL = environment.endpoints.marcas;
  private readonly http = inject(HttpClient);

  listar(): Observable<Marca[]> {
    return this.http.get<Marca[]>(this.apiURL);
  }

  criar(dados: { nome: string }): Observable<Marca> {
    return this.http.post<Marca>(this.apiURL, dados);
  }

  atualizar(dados: { id: number; nome: string }): Observable<Marca> {
    return this.http.put<Marca>(this.apiURL, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
}
