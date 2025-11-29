import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Students } from './students/students';
import { StudentFormComponent } from './student-form/student-form.component';
import { StudentDetailComponent } from './student-detail/student-detail.component';
import { adminGuard } from '../../core/guards/admin.guard';

/**
 * Configuración de rutas para el módulo de Estudiantes
 *
 * Rutas disponibles:
 * - /students -> Lista de estudiantes (Students) - Todos los usuarios autenticados
 * - /students/new -> Formulario para crear un nuevo estudiante - SOLO ADMIN
 * - /students/:id -> Ver detalle de un estudiante - Todos los usuarios autenticados
 * - /students/edit/:id -> Formulario para editar un estudiante existente - SOLO ADMIN
 *
 * NOTA: Estas son rutas "child" (forChild), ya que se cargan de forma lazy
 * desde el AppRoutingModule principal
 */
const routes: Routes = [
  // Ruta raíz del módulo de estudiantes (muestra la lista)
  // Accesible por todos los usuarios autenticados
  { path: '', component: Students },

  // Ruta para crear un nuevo estudiante - SOLO ADMIN
  // IMPORTANTE: Esta ruta debe ir ANTES de ':id' para que no se confunda
  { path: 'new', component: StudentFormComponent, canActivate: [adminGuard] },

  // Ruta para editar un estudiante existente - SOLO ADMIN
  // IMPORTANTE: Esta ruta debe ir ANTES de ':id' para que no se confunda
  { path: 'edit/:id', component: StudentFormComponent, canActivate: [adminGuard] },

  // Ruta para ver el detalle de un estudiante - Todos los usuarios
  // :id es un parámetro dinámico que representa el ID del estudiante
  { path: ':id', component: StudentDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)], // forChild() se usa para módulos feature
  exports: [RouterModule] // Exportamos para que esté disponible en StudentsModule
})
export class StudentsRoutingModule {}
