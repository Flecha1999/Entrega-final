import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

// Angular Material
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTooltipModule } from '@angular/material/tooltip';

// Routing
import { EnrollmentsRoutingModule } from './enrollments-routing-module';

// Components
import { EnrollmentsListComponent } from './enrollments-list/enrollments-list.component';
import { EnrollmentFormComponent } from './enrollment-form/enrollment-form.component';

/**
 * Módulo feature para gestión de inscripciones
 * Maneja la relación entre estudiantes y cursos
 */
@NgModule({
  declarations: [
    EnrollmentsListComponent,
    EnrollmentFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    EnrollmentsRoutingModule,

    // Material modules
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTooltipModule
  ]
})
export class EnrollmentsModule {}
