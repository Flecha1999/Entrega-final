import { Injectable } from '@angular/core';
import { Course } from './model/course';
import { COURSES_MOCK } from './data/mocks';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private courses: Course[] = COURSES_MOCK;

  constructor() {}

  // Obtener todos los cursos
  getAll(): Observable<Course[]> {
    return of(this.courses);
  }

  // Obtener curso por ID
  getById(id: number): Observable<Course | undefined> {
    return of(this.courses.find(c => c.id === id));
  }

  // Agregar curso nuevo
  add(course: Course): void {
    this.courses.push({ ...course, id: Date.now() });
  }

  // Actualizar curso existente
  update(updatedCourse: Course): void {
    this.courses = this.courses.map(c => c.id === updatedCourse.id ? updatedCourse : c);
  }

  // Eliminar curso
  delete(id: number): void {
    this.courses = this.courses.filter(c => c.id !== id);
  }
}
