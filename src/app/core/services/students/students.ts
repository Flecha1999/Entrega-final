import { Injectable } from '@angular/core';
import { Student } from '../courses/model/students';
import { STUDENTS_MOCK } from '../courses/data/mocks';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class StudentsService {
  private students: Student[] = STUDENTS_MOCK;

  constructor() {}

  // Obtener todos los alumnos
  getAll(): Observable<Student[]> {
    return of(this.students);
  }

  // Obtener alumno por ID
  getById(id: number): Observable<Student | undefined> {
    return of(this.students.find(s => s.id === id));
  }

  // Agregar alumno nuevo
  add(student: Student): void {
    this.students.push({ ...student, id: Date.now() });
  }

  // Actualizar alumno existente
  update(updatedStudent: Student): void {
    this.students = this.students.map(s => s.id === updatedStudent.id ? updatedStudent : s);
  }

  // Eliminar alumno
  delete(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }
}
