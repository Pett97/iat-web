import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from './login-service';
import { DadosLogin } from './interfaces/dados-login';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private formbuilder = inject(FormBuilder);
  private loginService = inject(LoginService);
  private router = inject(Router);

  loginForm = this.formbuilder.group({
    login: ['', Validators.required],
    senha: ['', Validators.required]
  });


  onSubmit(): void {
    if (this.loginForm.valid) {
      const dadosLogin = this.loginForm.value as DadosLogin;
      this.loginAction(dadosLogin).subscribe({
        next:(value) =>{
          this.router.navigate(['/calibres']);
        },
        error: (err) => {
          console.error('Erro ao efetuar login:', err);
        }
      })
    }
  }

  private loginAction(dadosLogin: DadosLogin) {
    return this.loginService.login(dadosLogin);
  }
}
