import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { mensagemErro } from '../api-erro';
import { Calibre } from '../interfaces/calibre';
import { CalibreService } from './calibre-service';

@Component({
  selector: 'app-calibres',
  imports: [ReactiveFormsModule],
  templateUrl: './calibres.html',
})
export class Calibres implements OnInit {
  private calibreService = inject(CalibreService);
  private fb = inject(FormBuilder);

  @ViewChild('modal') private modal!: ElementRef<HTMLDialogElement>;

  calibres = signal<Calibre[]>([]);
  erro = signal('');
  editandoId = signal<number | null>(null);

  form = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
  });

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.calibreService.listar().subscribe({
      next: (lista) => {
        this.calibres.set(lista);
        this.erro.set('');
      },
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  abrirNovo(): void {
    this.editandoId.set(null);
    this.form.reset();
    this.modal.nativeElement.showModal();
  }

  abrirEdicao(calibre: Calibre): void {
    this.editandoId.set(calibre.id);
    this.form.setValue({ nome: calibre.nome });
    this.modal.nativeElement.showModal();
  }

  fechar(): void {
    this.modal.nativeElement.close();
    this.form.reset();
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const nome = this.form.getRawValue().nome;
    const id = this.editandoId();
    const requisicao =
      id == null
        ? this.calibreService.criar({ nome })
        : this.calibreService.atualizar({ id, nome });

    requisicao.subscribe({
      next: () => {
        this.fechar();
        this.carregar();
      },
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  excluir(calibre: Calibre): void {
    if (!confirm(`Excluir o calibre ${calibre.nome}?`)) {
      return;
    }
    this.calibreService.excluir(calibre.id).subscribe({
      next: () => this.carregar(),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }
}
