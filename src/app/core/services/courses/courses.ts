import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Course } from './model/course';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * Servicio para gestionar la lógica de negocio de cursos
 * Maneja las operaciones CRUD (Create, Read, Update, Delete) de cursos
 *
 * Carga los datos iniciales desde assets/db.json y los mantiene en memoria
 * Los cambios se mantienen solo durante la sesión (se pierden al recargar)
 */
@Injectable({
  providedIn: 'root' // Hace que este servicio esté disponible en toda la aplicación
})
export class CoursesService {
  /**
   * Array privado que almacena los cursos en memoria
   */
  private courses: Course[] = [];

  /**
   * BehaviorSubject para manejar el estado de carga
   */
  private loaded$ = new BehaviorSubject<boolean>(false);

  constructor(private http: HttpClient) {
    this.loadInitialData();
  }

  /**
   * Carga los datos iniciales desde assets/db.json
   */
  private loadInitialData(): void {
    this.http.get<{ courses: any[] }>('assets/db.json').subscribe({
      next: (data) => {
        this.courses = data.courses.map(course => ({
          ...course,
          beginDate: new Date(course.beginDate),
          endDate: new Date(course.endDate)
        }));
        this.loaded$.next(true);
      },
      error: (error) => {
        console.error('Error cargando datos iniciales:', error);
        this.courses = [];
        this.loaded$.next(true);
      }
    });
  }

  /**
   * Obtiene todos los cursos disponibles
   * @returns Observable con un array de todos los cursos
   */
  getAll(): Observable<Course[]> {
    return of([...this.courses]);
  }

  /**
   * Busca un curso específico por su ID
   * @param id - ID del curso a buscar
   * @returns Observable con el curso encontrado o undefined
   */
  getById(id: number): Observable<Course | undefined> {
    return of(this.courses.find(c => c.id === id));
  }

  /**
   * Agrega un nuevo curso al sistema
   * @param course - Objeto con los datos del nuevo curso
   * @returns Observable con el curso creado (incluyendo el ID generado)
   */
  add(course: Course): Observable<Course> {
    const newCourse = { ...course, id: Date.now() };
    this.courses.push(newCourse);
    return of(newCourse);
  }

  /**
   * Actualiza un curso existente
   * @param updatedCourse - Curso con los datos actualizados (debe incluir el ID)
   * @returns Observable con el curso actualizado
   */
  update(updatedCourse: Course): Observable<Course> {
    this.courses = this.courses.map(c =>
      c.id === updatedCourse.id ? updatedCourse : c
    );
    return of(updatedCourse);
  }

  /**
   * Elimina un curso del sistema
   * @param id - ID del curso a eliminar
   * @returns Observable<void> que se completa cuando la operación termina
   */
  delete(id: number): Observable<void> {
    this.courses = this.courses.filter(c => c.id !== id);
    return of(undefined);
  }
}
