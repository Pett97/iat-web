import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';
import { Aluno, AlunoPayload } from './aluno';

@Service()
export class AlunoService {
  private readonly apiURL = environment.endpoints.aluno;
  private readonly http = inject(HttpClient);

  listar(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.apiURL);
  }

  listarExcluidos(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(`${this.apiURL}/deletados`);
  }

  criar(dados: AlunoPayload): Observable<Aluno> {
    return this.http.post<Aluno>(this.apiURL, dados);
  }

  atualizar(id: number, dados: AlunoPayload): Observable<Aluno> {
    return this.http.put<Aluno>(`${this.apiURL}/${id}`, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }

  recuperar(id: number): Observable<void> {
    return this.http.post<void>(`${this.apiURL}/recuperar-aluno/${id}`, null);
  }
}
