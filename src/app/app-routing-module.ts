import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

/**
 * Configuración de rutas principal de la aplicación
 *
 * Este archivo define las rutas de nivel superior y usa Lazy Loading
 * para cargar los módulos feature solo cuando son necesarios.
 *
 * LAZY LOADING: Los módulos se cargan bajo demanda (cuando el usuario navega a ellos)
 * en lugar de cargar todo al inicio. Esto mejora el tiempo de carga inicial.
 */
const routes: Routes = [
  /**
   * Ruta raíz ('/')
   * Redirige automáticamente a /auth/login cuando el usuario accede a la raíz
   * pathMatch: 'full' indica que debe coincidir exactamente con la ruta vacía
   */
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },

  /**
   * Ruta /auth
   * Carga el módulo de autenticación (login, gestión de usuarios)
   */
  {
    path: 'auth',
    loadChildren: () =>
      import('./featured/auth/auth-module').then(m => m.AuthModule)
  },

  /**
   * Ruta /students
   * Carga el módulo de estudiantes de forma lazy (bajo demanda)
   * loadChildren usa una función que retorna una promesa con el módulo
   * Protegida con authGuard: requiere estar autenticado
   */
  {
    path: 'students',
    loadChildren: () =>
      import('./featured/students/students-module').then(m => m.StudentsModule),
    canActivate: [authGuard]
  },

  /**
   * Ruta /courses
   * Carga el módulo de cursos de forma lazy (bajo demanda)
   * Protegida con authGuard: requiere estar autenticado
   */
  {
    path: 'courses',
    loadChildren: () =>
      import('./featured/courses/courses-module').then(m => m.CoursesModule),
    canActivate: [authGuard]
  },

  /**
   * Ruta /enrollments
   * Carga el módulo de inscripciones de forma lazy (bajo demanda)
   * Protegida con authGuard: requiere estar autenticado
   */
  {
    path: 'enrollments',
    loadChildren: () =>
      import('./featured/enrollments/enrollments-module').then(m => m.EnrollmentsModule),
    canActivate: [authGuard]
  },

  /**
   * Ruta wildcard ('**')
   * Captura cualquier ruta que no coincida con las anteriores
   * Redirige a /students (página por defecto)
   * IMPORTANTE: Debe ser la última ruta en el array
   */
  {
    path: '**',
    redirectTo: 'students'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], // forRoot() se usa solo en el módulo principal
  exports: [RouterModule] // Exportamos para que esté disponible en AppModule
})
export class AppRoutingModule {}
