
import {
  Component,
  ElementRef,
  EventEmitter,
  Output,
  ViewChild,
  inject,
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { CalibreService } from '../calibre-service';

@Component({
  selector: 'app-calibre-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './calibre-form-component.html',
  styleUrl: './calibre-form-component.css',
})
export class CalibreFormComponent {
  private fb = inject(FormBuilder);
  private calibreService = inject(CalibreService);

  @ViewChild('modalNovoCalibre')
  private modalNovoCalibre!: ElementRef<HTMLDialogElement>;

  @Output() calibreCadastrado = new EventEmitter<void>();

  calibreForm = this.fb.group({
    nome: ['', [
      Validators.required,
      Validators.minLength(3),
    ]],
  });

  abrir(): void {
    this.modalNovoCalibre.nativeElement.showModal();
  }

  fechar(): void {
    this.modalNovoCalibre.nativeElement.close();
    this.calibreForm.reset();
  }

  onSubmit(): void {
    if (this.calibreForm.invalid) {
      this.calibreForm.markAllAsTouched();
      return;
    }

    const calibre = this.calibreForm.value as string;

    this.calibreService.cadastrarNovoCalibre(calibre).subscribe({
      next: () => {
        this.calibreCadastrado.emit();
        this.fechar();
      },
      error: (err) => {
        alert(err.error);
      },
    });
  }
}
