import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { mensagemErro, paraDatetimeLocal, paraLocalDateTime } from '../api-erro';
import { STATUS_MUNICAO } from '../enums';
import { Lote } from '../lotes/lote';
import { LoteService } from '../lotes/lote-service';
import { Embalagem } from './embalagem';
import { EmbalagemService } from './embalagem-service';

@Component({
  selector: 'app-embalagens',
  imports: [ReactiveFormsModule],
  templateUrl: './embalagens.html',
})
export class Embalagens implements OnInit {
  private embalagemService = inject(EmbalagemService);
  private loteService = inject(LoteService);
  private fb = inject(FormBuilder);

  @ViewChild('modal') private modal!: ElementRef<HTMLDialogElement>;

  readonly statusOpcoes = STATUS_MUNICAO;
  embalagens = signal<Embalagem[]>([]);
  lotes = signal<Lote[]>([]);
  erro = signal('');
  editandoId = signal<number | null>(null);

  form = this.fb.nonNullable.group({
    codigo: ['', [Validators.required, Validators.minLength(3)]],
    idLote: ['', Validators.required],
    statusMunicao: ['DISPONIVEL', Validators.required],
    dataEntrada: [''],
    dataSaida: [''],
  });

  ngOnInit(): void {
    this.carregar();
    this.loteService.listar().subscribe({
      next: (lista) => this.lotes.set(lista),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  carregar(): void {
    this.embalagemService.listar().subscribe({
      next: (lista) => {
        this.embalagens.set(lista);
        this.erro.set('');
      },
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  abrirNovo(): void {
    this.editandoId.set(null);
    this.form.reset({ statusMunicao: 'DISPONIVEL' });
    this.modal.nativeElement.showModal();
  }

  abrirEdicao(embalagem: Embalagem): void {
    this.editandoId.set(embalagem.id);
    this.form.setValue({
      codigo: embalagem.codigo,
      idLote: String(embalagem.lote.id),
      statusMunicao: embalagem.statusMunicao,
      dataEntrada: paraDatetimeLocal(embalagem.dataEntrada),
      dataSaida: paraDatetimeLocal(embalagem.dataSaida),
    });
    this.modal.nativeElement.showModal();
  }

  fechar(): void {
    this.modal.nativeElement.close();
    this.form.reset({ statusMunicao: 'DISPONIVEL' });
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const valor = this.form.getRawValue();
    const base = {
      codigo: valor.codigo,
      idLote: Number(valor.idLote),
      statusMunicao: valor.statusMunicao,
      dataEntrada: paraLocalDateTime(valor.dataEntrada),
    };
    const id = this.editandoId();
    const requisicao =
      id == null
        ? this.embalagemService.criar(base)
        : this.embalagemService.atualizar({
            ...base,
            id,
            dataSaida: paraLocalDateTime(valor.dataSaida),
          });

    requisicao.subscribe({
      next: () => {
        this.fechar();
        this.carregar();
      },
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  excluir(embalagem: Embalagem): void {
    if (!confirm(`Excluir a embalagem ${embalagem.codigo}?`)) {
      return;
    }
    this.embalagemService.excluir(embalagem.id).subscribe({
      next: () => this.carregar(),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }
}
