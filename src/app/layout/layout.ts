import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LoginService } from '../login/login-service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
})
export class Layout {
  private loginService = inject(LoginService);
  private router = inject(Router);

  sair(): void {
    this.loginService.logout();
    this.router.navigate(['/login']);
  }
}
