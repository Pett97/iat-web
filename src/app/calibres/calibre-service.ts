import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Calibre } from '../interfaces/calibre';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environments';

@Service()
export class CalibreService {
  private readonly apiURL = environment.endpoints.calibres;
  private readonly http = inject(HttpClient);

  listar(): Observable<Calibre[]> {
    return this.http.get<Calibre[]>(this.apiURL);
  }

  criar(dados: { nome: string }): Observable<Calibre> {
    return this.http.post<Calibre>(this.apiURL, dados);
  }

  atualizar(dados: { id: number; nome: string }): Observable<Calibre> {
    return this.http.put<Calibre>(this.apiURL, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
}
