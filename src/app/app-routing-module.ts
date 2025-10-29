import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'students',
    pathMatch: 'full'
  },
  {
    path: 'students',
    loadChildren: () =>
      import('./featured/students/students-module').then(m => m.StudentsModule)
  },
  {
    path: 'courses',
    loadChildren: () =>
      import('./featured/courses/courses-module').then(m => m.CoursesModule)
  },
  {
    path: '**',
    redirectTo: 'students'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
