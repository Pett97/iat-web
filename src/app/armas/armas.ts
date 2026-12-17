import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { mensagemErro } from '../api-erro';
import { CalibreService } from '../calibres/calibre-service';
import { Calibre } from '../interfaces/calibre';
import {
  LOCAIS_REGISTRO_ARMA,
  SENTIDOS_RAIAS_ARMA,
  TIPOS_ALMA_ARMA,
  TIPOS_USO_ARMA,
} from '../enums';
import { Marca } from '../marcas/marca';
import { MarcaService } from '../marcas/marca-service';
import { Arma, ArmaPayload } from './arma';
import { ArmaService } from './arma-service';

@Component({
  selector: 'app-armas',
  imports: [ReactiveFormsModule],
  templateUrl: './armas.html',
})
export class Armas implements OnInit {
  private armaService = inject(ArmaService);
  private calibreService = inject(CalibreService);
  private marcaService = inject(MarcaService);
  private fb = inject(FormBuilder);

  @ViewChild('modal') private modal!: ElementRef<HTMLDialogElement>;

  readonly locais = LOCAIS_REGISTRO_ARMA;
  readonly tiposAlma = TIPOS_ALMA_ARMA;
  readonly tiposUso = TIPOS_USO_ARMA;
  readonly sentidos = SENTIDOS_RAIAS_ARMA;

  armas = signal<Arma[]>([]);
  calibres = signal<Calibre[]>([]);
  marcas = signal<Marca[]>([]);
  erro = signal('');
  editandoId = signal<number | null>(null);

  form = this.fb.nonNullable.group({
    localRegistroArma: ['', Validators.required],
    numeroCraf: ['', Validators.required],
    numeroSerie: ['', Validators.required],
    numeroCano: ['', Validators.required],
    modelo: ['', Validators.required],
    calibreId: ['', Validators.required],
    marcaId: ['', Validators.required],
    tipoAlmaArma: ['', Validators.required],
    tipoUsoArma: ['', Validators.required],
    numeroRaias: [0, [Validators.required, Validators.min(0)]],
    sentidoRaiasArma: [''],
    vencimentoIndeterminado: [false],
    dataVencimentoCraf: [''],
  });

  ngOnInit(): void {
    this.carregar();
    this.calibreService.listar().subscribe({
      next: (lista) => this.calibres.set(lista),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
    this.marcaService.listar().subscribe({
      next: (lista) => this.marcas.set(lista),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  carregar(): void {
    this.armaService.listar().subscribe({
      next: (lista) => {
        this.armas.set(lista);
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

  abrirEdicao(arma: Arma): void {
    this.editandoId.set(arma.id);
    this.form.setValue({
      localRegistroArma: arma.localRegistroArma,
      numeroCraf: arma.numeroCraf,
      numeroSerie: arma.numeroSerie,
      numeroCano: arma.numeroCano,
      modelo: arma.modelo,
      calibreId: String(arma.calibre.id),
      marcaId: String(arma.marca.id),
      tipoAlmaArma: arma.tipoAlmaArma,
      tipoUsoArma: arma.tipoUsoArma,
      numeroRaias: arma.numeroRaias,
      sentidoRaiasArma: arma.sentidoRaiasArma ?? '',
      vencimentoIndeterminado: false,
      dataVencimentoCraf: '',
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
    const id = this.editandoId();
    const dados = this.montarPayload(id);
    const requisicao =
      id == null ? this.armaService.criar(dados) : this.armaService.atualizar(dados);
    requisicao.subscribe({
      next: () => {
        this.fechar();
        this.carregar();
      },
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  excluir(arma: Arma): void {
    if (!confirm(`Excluir a arma ${arma.modelo}?`)) {
      return;
    }
    this.armaService.excluir(arma.id).subscribe({
      next: () => this.carregar(),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  private montarPayload(id: number | null): ArmaPayload {
    const valor = this.form.getRawValue();
    return {
      ...(id == null ? {} : { id }),
      localRegistroArma: valor.localRegistroArma,
      numeroCraf: valor.numeroCraf,
      numeroSerie: valor.numeroSerie,
      numeroCano: valor.numeroCano,
      modelo: valor.modelo,
      calibreId: Number(valor.calibreId),
      marcaId: Number(valor.marcaId),
      tipoAlmaArma: valor.tipoAlmaArma,
      tipoUsoArma: valor.tipoUsoArma,
      numeroRaias: Number(valor.numeroRaias),
      sentidoRaiasArma: valor.sentidoRaiasArma || null,
      vencimentoIndeterminado: valor.vencimentoIndeterminado,
      dataVencimentoCraf: valor.dataVencimentoCraf || null,
    };
  }
}
