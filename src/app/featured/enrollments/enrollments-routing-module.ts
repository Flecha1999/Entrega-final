import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EnrollmentsListComponent } from './enrollments-list/enrollments-list.component';
import { EnrollmentFormComponent } from './enrollment-form/enrollment-form.component';

/**
 * Configuración de rutas para el módulo de inscripciones
 */
const routes: Routes = [
  {
    path: '',
    component: EnrollmentsListComponent
  },
  {
    path: 'new',
    component: EnrollmentFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EnrollmentsRoutingModule {}
