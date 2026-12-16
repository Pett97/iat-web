import { CommonModule } from '@angular/common';
import { Component, inject, ViewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { CalibreFormComponent } from './calibre-form-component/calibre-form-component';
import { CalibreService } from './calibre-service';
import { Subject } from 'rxjs';

@Component({
  imports: [CommonModule, CalibreFormComponent],
  selector: 'app-calibres',
  styleUrl: './calibres.css',
  templateUrl: './calibres.html',
})
export class Calibres {
  private calibreService = inject(CalibreService);
  @ViewChild(CalibreFormComponent)
  private calibreFormComponent!: CalibreFormComponent;
   private recarregar = new Subject<void>();
  
  calibres = toSignal(this.calibreService.listarTodosOsCalibres(), { initialValue: [] });


  abrirModal(): void {
    this.calibreFormComponent.abrir();
  }

 atualizarLista(): void {
    this.recarregar.next();
  }
}