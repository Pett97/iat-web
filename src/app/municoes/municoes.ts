import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { mensagemErro } from '../api-erro';
import { CalibreService } from '../calibres/calibre-service';
import { Calibre } from '../interfaces/calibre';
import { Municao } from './municao';
import { MunicaoService } from './municao-service';

@Component({
  selector: 'app-municoes',
  imports: [ReactiveFormsModule],
  templateUrl: './municoes.html',
})
export class Municoes implements OnInit {
  private municaoService = inject(MunicaoService);
  private calibreService = inject(CalibreService);
  private fb = inject(FormBuilder);

  @ViewChild('modal') private modal!: ElementRef<HTMLDialogElement>;

  municoes = signal<Municao[]>([]);
  calibres = signal<Calibre[]>([]);
  erro = signal('');
  editandoId = signal<number | null>(null);

  form = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(74)]],
    sku: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(74)]],
    preco: [0, [Validators.required, Validators.min(0)]],
    quantidade: [0, [Validators.required, Validators.min(0)]],
    calibreId: ['', Validators.required],
  });

  ngOnInit(): void {
    this.carregar();
    this.calibreService.listar().subscribe({
      next: (lista) => this.calibres.set(lista),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  carregar(): void {
    this.municaoService.listar().subscribe({
      next: (lista) => {
        this.municoes.set(lista);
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

  abrirEdicao(municao: Municao): void {
    this.editandoId.set(municao.id);
    this.form.setValue({
      nome: municao.nome,
      sku: municao.sku,
      preco: municao.preco,
      quantidade: 0,
      calibreId: String(municao.calibre.id),
    });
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
    const valor = this.form.getRawValue();
    const id = this.editandoId();
    const base = {
      nome: valor.nome,
      sku: valor.sku,
      preco: Number(valor.preco),
      calibreId: Number(valor.calibreId),
    };
    const requisicao =
      id == null
        ? this.municaoService.criar({ ...base, quantidade: Number(valor.quantidade) })
        : this.municaoService.atualizar({ ...base, id });

    requisicao.subscribe({
      next: () => {
        this.fechar();
        this.carregar();
      },
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  excluir(municao: Municao): void {
    if (!confirm(`Excluir a munição ${municao.nome}?`)) {
      return;
    }
    this.municaoService.excluir(municao.id).subscribe({
      next: () => this.carregar(),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }
}
