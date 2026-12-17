import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { mensagemErro } from '../api-erro';
import { Marca } from './marca';
import { MarcaService } from './marca-service';

@Component({
  selector: 'app-marcas',
  imports: [ReactiveFormsModule],
  templateUrl: './marcas.html',
})
export class Marcas implements OnInit {
  private marcaService = inject(MarcaService);
  private fb = inject(FormBuilder);

  @ViewChild('modal') private modal!: ElementRef<HTMLDialogElement>;

  marcas = signal<Marca[]>([]);
  erro = signal('');
  editandoId = signal<number | null>(null);

  form = this.fb.nonNullable.group({
    nome: ['', Validators.required],
  });

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.marcaService.listar().subscribe({
      next: (lista) => {
        this.marcas.set(lista);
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

  abrirEdicao(marca: Marca): void {
    this.editandoId.set(marca.id);
    this.form.setValue({ nome: marca.nome });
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
      id == null ? this.marcaService.criar({ nome }) : this.marcaService.atualizar({ id, nome });

    requisicao.subscribe({
      next: () => {
        this.fechar();
        this.carregar();
      },
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  excluir(marca: Marca): void {
    if (!confirm(`Excluir a marca ${marca.nome}?`)) {
      return;
    }
    this.marcaService.excluir(marca.id).subscribe({
      next: () => this.carregar(),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }
}
