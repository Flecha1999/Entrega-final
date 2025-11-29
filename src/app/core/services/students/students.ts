import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Student } from '../courses/model/students';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { tap, map } from 'rxjs/operators';

/**
 * Servicio para gestionar la lógica de negocio de estudiantes
 * Maneja las operaciones CRUD (Create, Read, Update, Delete) de estudiantes
 *
 * Carga los datos iniciales desde assets/db.json y los mantiene en memoria
 * Los cambios se mantienen solo durante la sesión (se pierden al recargar)
 */
@Injectable({
  providedIn: 'root' // Hace que este servicio esté disponible en toda la aplicación
})

export class StudentsService {
  /**
   * Array privado que almacena los estudiantes en memoria
   */
  private students: Student[] = [];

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
    this.http.get<{ students: Student[] }>('assets/db.json').subscribe({
      next: (data) => {
        this.students = [...data.students];
        this.loaded$.next(true);
      },
      error: (error) => {
        console.error('Error cargando datos iniciales:', error);
        this.students = [];
        this.loaded$.next(true);
      }
    });
  }

  /**
   * Obtiene todos los estudiantes disponibles
   * @returns Observable con un array de todos los estudiantes
   */
  getAll(): Observable<Student[]> {
    return of([...this.students]);
  }

  /**
   * Busca un estudiante específico por su ID
   * @param id - ID del estudiante a buscar
   * @returns Observable con el estudiante encontrado o undefined
   */
  getById(id: number): Observable<Student | undefined> {
    return of(this.students.find(s => s.id === id));
  }

  /**
   * Agrega un nuevo estudiante al sistema
   * @param student - Objeto con los datos del nuevo estudiante
   * @returns Observable con el estudiante creado (incluyendo el ID generado)
   */
  add(student: Student): Observable<Student> {
    const newStudent = { ...student, id: Date.now() };
    this.students.push(newStudent);
    return of(newStudent);
  }

  /**
   * Actualiza un estudiante existente
   * @param updatedStudent - Estudiante con los datos actualizados (debe incluir el ID)
   * @returns Observable con el estudiante actualizado
   */
  update(updatedStudent: Student): Observable<Student> {
    this.students = this.students.map(s =>
      s.id === updatedStudent.id ? updatedStudent : s
    );
    return of(updatedStudent);
  }

  /**
   * Elimina un estudiante del sistema
   * @param id - ID del estudiante a eliminar
   * @returns Observable<void> que se completa cuando la operación termina
   */
  delete(id: number): Observable<void> {
    this.students = this.students.filter(s => s.id !== id);
    return of(undefined);
  }
}
