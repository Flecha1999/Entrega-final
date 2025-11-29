import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { StudentsRoutingModule } from './students-routing-module';
import { Students } from './students/students';
import { StudentFormComponent } from './student-form/student-form.component';
import { StudentDetailComponent } from './student-detail/student-detail.component';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { EffectsModule } from '@ngrx/effects';
import { StudentsEffects } from '../../core/store/students/students.effects';

/**
 * Módulo Feature de Estudiantes
 *
 * Este módulo encapsula toda la funcionalidad relacionada con estudiantes:
 * - Lista de estudiantes
 * - Creación de estudiantes
 * - Edición de estudiantes
 * - Eliminación de estudiantes
 *
 * LAZY LOADING: Este módulo se carga solo cuando el usuario navega a /students
 */
@NgModule({
  /**
   * declarations: Componentes que pertenecen a este módulo
   * Solo estos componentes pueden usar las directivas/pipes declarados aquí
   */
  declarations: [
    Students,              // Componente de lista de estudiantes
    StudentFormComponent,  // Componente de formulario (crear/editar)
    StudentDetailComponent // Componente de detalle de estudiante
  ],

  /**
   * imports: Módulos externos que este módulo necesita
   */
  imports: [
    CommonModule,          // Directivas comunes de Angular (ngIf, ngFor, etc.)
    ReactiveFormsModule,   // Necesario para usar FormGroup y FormBuilder
    StudentsRoutingModule, // Configuración de rutas del módulo

    // Módulos de Angular Material para la UI
    MatTableModule,        // Tablas
    MatButtonModule,       // Botones
    MatIconModule,         // Iconos
    MatFormFieldModule,    // Campos de formulario
    MatInputModule,        // Inputs
    MatSelectModule,       // Dropdowns/selects
    MatCardModule,         // Tarjetas
    MatTooltipModule,      // Tooltips
    MatProgressSpinnerModule, // Spinners de carga
    MatPaginatorModule,    // Paginación
    MatSortModule,         // Ordenamiento

    // NgRx Effects para este módulo
    EffectsModule.forFeature([StudentsEffects])
  ]
})
export class StudentsModule {}
