import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { environment } from '../../environments/environments';
import { DadosLogin } from './interfaces/dados-login';
import { TokenResponse } from './interfaces/token-response';

@Service()
export class LoginService {
   private readonly apiURL = `${environment.endpoints.login}`;
   private readonly http = inject(HttpClient);
   login(dadosLogin: DadosLogin): Observable<TokenResponse> {
      return this.http.post<TokenResponse>(this.apiURL, dadosLogin).pipe(
         tap((response) => {
            sessionStorage.setItem("jwt_token", response.token);
         })
      );
   }

   getToken(): string | null {
      return sessionStorage.getItem('jwt_token');
   }
   logout(): void {
      sessionStorage.removeItem('jwt_token');
   }

}
