import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { mensagemErro } from '../api-erro';
import { ESTADOS } from '../enums';
import { Aluno, AlunoPayload } from './aluno';
import { AlunoService } from './aluno-service';

@Component({
  selector: 'app-alunos',
  imports: [ReactiveFormsModule],
  templateUrl: './alunos.html',
})
export class Alunos implements OnInit {
  private alunoService = inject(AlunoService);
  private fb = inject(FormBuilder);

  @ViewChild('modal') private modal!: ElementRef<HTMLDialogElement>;

  readonly estados = ESTADOS;
  alunos = signal<Aluno[]>([]);
  erro = signal('');
  editandoId = signal<number | null>(null);
  vendoExcluidos = signal(false);

  form = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    cpf: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    rg: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(20)]],
    rgDataExpedicao: ['', Validators.required],
    telefonePrincipal: ['', [Validators.required, Validators.pattern(/^\d{10,11}$/)]],
    telefonePrincipalTemWhatsapp: [false],
    telefoneSecundario: [''],
    telefoneSecundarioTemWhatsapp: [false],
    emailPrincipal: ['', [Validators.required, Validators.email]],
    emailPrincipalValidado: [false],
    emailSecundario: ['', Validators.email],
    emailSecundarioValidado: [false],
    cep: ['', [Validators.required, Validators.minLength(8)]],
    estado: ['', Validators.required],
    cidade: ['', [Validators.required, Validators.minLength(4)]],
    logradouro: ['', [Validators.required, Validators.minLength(4)]],
    numeroLogradouro: [0, [Validators.required, Validators.min(0)]],
    complemento: [''],
  });

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    const consulta = this.vendoExcluidos()
      ? this.alunoService.listarExcluidos()
      : this.alunoService.listar();
    consulta.subscribe({
      next: (lista) => {
        this.alunos.set(lista);
        this.erro.set('');
      },
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  mostrarAtivos(): void {
    this.vendoExcluidos.set(false);
    this.carregar();
  }

  mostrarExcluidos(): void {
    this.vendoExcluidos.set(true);
    this.carregar();
  }

  abrirNovo(): void {
    this.editandoId.set(null);
    this.form.reset();
    this.modal.nativeElement.showModal();
  }

  abrirEdicao(aluno: Aluno): void {
    this.editandoId.set(aluno.id);
    this.form.setValue({
      nome: aluno.nome,
      cpf: aluno.cpf,
      rg: aluno.rg,
      rgDataExpedicao: aluno.rgDataExpedicao ?? '',
      telefonePrincipal: aluno.telefonePrincipal,
      telefonePrincipalTemWhatsapp: aluno.telefonePrincipalTemWhatsapp,
      telefoneSecundario: aluno.telefoneSecundario ?? '',
      telefoneSecundarioTemWhatsapp: aluno.telefoneSecundarioTemWhatsapp,
      emailPrincipal: aluno.emailPrincipal,
      emailPrincipalValidado: aluno.emailPrincipalValidado,
      emailSecundario: aluno.emailSecundario ?? '',
      emailSecundarioValidado: aluno.emailSecundarioValidado,
      cep: aluno.cep,
      estado: aluno.estado,
      cidade: aluno.cidade,
      logradouro: aluno.logradouro,
      numeroLogradouro: aluno.numeroLogradouro,
      complemento: aluno.complemento ?? '',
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
      id == null ? this.alunoService.criar(dados) : this.alunoService.atualizar(id, dados);
    requisicao.subscribe({
      next: () => {
        this.fechar();
        this.carregar();
      },
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  excluir(aluno: Aluno): void {
    if (!confirm(`Excluir o aluno ${aluno.nome}?`)) {
      return;
    }
    this.alunoService.excluir(aluno.id).subscribe({
      next: () => this.carregar(),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  recuperar(aluno: Aluno): void {
    this.alunoService.recuperar(aluno.id).subscribe({
      next: () => this.carregar(),
      error: (err) => this.erro.set(mensagemErro(err)),
    });
  }

  private montarPayload(id: number | null): AlunoPayload {
    const valor = this.form.getRawValue();
    return {
      ...(id == null ? {} : { id }),
      nome: valor.nome,
      cpf: valor.cpf,
      rg: valor.rg,
      rgDataExpedicao: valor.rgDataExpedicao,
      telefonePrincipal: valor.telefonePrincipal,
      telefonePrincipalTemWhatsapp: valor.telefonePrincipalTemWhatsapp,
      telefoneSecundario: valor.telefoneSecundario || null,
      telefoneSecundarioTemWhatsapp: valor.telefoneSecundarioTemWhatsapp,
      emailPrincipal: valor.emailPrincipal,
      emailPrincipalValidado: valor.emailPrincipalValidado,
      emailSecundario: valor.emailSecundario || null,
      emailSecundarioValidado: valor.emailSecundarioValidado,
      cep: valor.cep,
      estado: valor.estado,
      cidade: valor.cidade,
      logradouro: valor.logradouro,
      numeroLogradouro: Number(valor.numeroLogradouro),
      complemento: valor.complemento || null,
    };
  }
}
