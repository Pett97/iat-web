import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { mensagemErro } from '../api-erro';
import { Municao } from '../municoes/municao';
import { MunicaoService } from '../municoes/municao-service';
import { Lote } from './lote';
import { LoteService } from './lote-service';

@Component({
  selector: 'app-lotes',
  imports: [ReactiveFormsModule],
  templateUrl: './lotes.html',
})
export class Lotes implements OnInit {
  private loteService = inject(LoteService);
  private municaoService = inject(MunicaoService);
  private fb = inject(FormBuilder);

  @ViewChild('modal') private modal!: ElementRef<HTMLDialogElement>;

  lotes = signal<Lote[]>([]);
  municoes = signal<Municao[]>([]);
  erro = signal('');
  editandoId = signal<number | null>(null);

  form = this.fb.nonNullable.group({
    codigo: ['', [Validators.required, Validators.minLength(3)]],
    produtoId: ['', Validators.required],
  });

  ngOnInit(): void {
    this.carregar();
    this.municaoService.listar().subscribe({
      next: (lista) => this.municoes.set(lista),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  carregar(): void {
    this.loteService.listar().subscribe({
      next: (lista) => {
        this.lotes.set(lista);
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

  abrirEdicao(lote: Lote): void {
    const municao = this.municoes().find((item) => item.nome === lote.nomeMunicao);
    this.editandoId.set(lote.id);
    this.form.setValue({
      codigo: lote.codigo,
      produtoId: municao ? String(municao.id) : '',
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
    const produtoId = Number(valor.produtoId);
    const id = this.editandoId();
    const requisicao =
      id == null
        ? this.loteService.criar({ codigo: valor.codigo, produtoId })
        : this.loteService.atualizar({ loteId: id, codigo: valor.codigo, produtoId });

    requisicao.subscribe({
      next: () => {
        this.fechar();
        this.carregar();
      },
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  excluir(lote: Lote): void {
    if (!confirm(`Excluir o lote ${lote.codigo}?`)) {
      return;
    }
    this.loteService.excluir(lote.id).subscribe({
      next: () => this.carregar(),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }
}
