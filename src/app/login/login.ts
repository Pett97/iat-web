import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from './login-service';
import { DadosLogin } from './interfaces/dados-login';
import { Router } from '@angular/router';
import { mensagemErro } from '../api-erro';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private formbuilder = inject(FormBuilder);
  private loginService = inject(LoginService);
  private router = inject(Router);

  erro = signal('');

  loginForm = this.formbuilder.nonNullable.group({
    login: ['', Validators.required],
    senha: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    const dadosLogin = this.loginForm.getRawValue() as DadosLogin;
    this.loginAction(dadosLogin).subscribe({
      next: () => {
        this.router.navigate(['/alunos']);
      },
      error: (err) => {
        this.erro.set(mensagemErro(err));
      },
    });
  }

  private loginAction(dadosLogin: DadosLogin) {
    return this.loginService.login(dadosLogin);
  }
}
