import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoursesListComponent } from './courses-list/courses-list.component';
import { CourseFormComponent } from './course-form/course-form.component';
import { CourseDetailComponent } from './course-detail/course-detail.component';
import { adminGuard } from '../../core/guards/admin.guard';

/**
 * Configuración de rutas para el módulo de Cursos
 *
 * Rutas disponibles:
 * - /courses -> Lista de cursos (CoursesListComponent) - Todos los usuarios autenticados
 * - /courses/new -> Formulario para crear un nuevo curso - SOLO ADMIN
 * - /courses/:id -> Ver detalle de un curso - Todos los usuarios autenticados
 * - /courses/edit/:id -> Formulario para editar un curso existente - SOLO ADMIN
 *
 * NOTA: Estas son rutas "child" (forChild), ya que se cargan de forma lazy
 * desde el AppRoutingModule principal
 */
const routes: Routes = [
  // Ruta raíz del módulo de cursos (muestra la lista)
  // Accesible por todos los usuarios autenticados
  { path: '', component: CoursesListComponent },

  // Ruta para crear un nuevo curso - SOLO ADMIN
  // IMPORTANTE: Esta ruta debe ir ANTES de ':id' para que no se confunda
  { path: 'new', component: CourseFormComponent, canActivate: [adminGuard] },

  // Ruta para editar un curso existente - SOLO ADMIN
  // IMPORTANTE: Esta ruta debe ir ANTES de ':id' para que no se confunda
  { path: 'edit/:id', component: CourseFormComponent, canActivate: [adminGuard] },

  // Ruta para ver el detalle de un curso - Todos los usuarios
  // :id es un parámetro dinámico que representa el ID del curso
  { path: ':id', component: CourseDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)], // forChild() se usa para módulos feature
  exports: [RouterModule] // Exportamos para que esté disponible en CoursesModule
})
export class CoursesRoutingModule { }
