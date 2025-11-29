import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { CoursesRoutingModule } from './courses-routing-module';
import { CoursesListComponent } from './courses-list/courses-list.component';
import { CourseFormComponent } from './course-form/course-form.component';
import { CourseDetailComponent } from './course-detail/course-detail.component';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';

/**
 * Módulo Feature de Cursos
 *
 * Este módulo encapsula toda la funcionalidad relacionada con cursos:
 * - Lista de cursos
 * - Creación de cursos
 * - Edición de cursos
 * - Eliminación de cursos
 *
 * LAZY LOADING: Este módulo se carga solo cuando el usuario navega a /courses
 */
@NgModule({
  /**
   * declarations: Componentes que pertenecen a este módulo
   * Solo estos componentes pueden usar las directivas/pipes declarados aquí
   */
  declarations: [
    CoursesListComponent,  // Componente de lista de cursos
    CourseFormComponent,   // Componente de formulario (crear/editar)
    CourseDetailComponent  // Componente de detalle de curso
  ],

  /**
   * imports: Módulos externos que este módulo necesita
   */
  imports: [
    CommonModule,          // Directivas comunes de Angular (ngIf, ngFor, etc.)
    ReactiveFormsModule,   // Necesario para usar FormGroup y FormBuilder
    CoursesRoutingModule,  // Configuración de rutas del módulo

    // Módulos de Angular Material para la UI
    MatTableModule,        // Tablas
    MatButtonModule,       // Botones
    MatIconModule,         // Iconos
    MatFormFieldModule,    // Campos de formulario
    MatInputModule,        // Inputs
    MatSelectModule,       // Dropdowns/selects
    MatCardModule,         // Tarjetas
    MatDialogModule,       // Diálogos modales
    MatTooltipModule,      // Tooltips
    MatProgressSpinnerModule, // Spinners de carga
    MatPaginatorModule,    // Paginación
    MatSortModule          // Ordenamiento
  ]
})
export class CoursesModule { }
