import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Calibre } from '../interfaces/calibre';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environments';

@Service()
export class CalibreService {
  private readonly apiURL = `${environment.endpoints.calibres}`;
  private readonly http = inject(HttpClient);

  listarTodosOsCalibres(): Observable<Calibre[]> {
    return this.http.get<Calibre[]>(this.apiURL);
  }

  cadastrarNovoCalibre(nome:string):Observable<Calibre>{
    return this.http.post<Calibre>(this.apiURL,nome);
  }
}
