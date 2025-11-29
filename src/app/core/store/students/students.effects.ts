import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, tap } from 'rxjs/operators';
import { StudentsService } from '../../services/students/students';
import { Student } from '../../services/courses/model/students';
import * as StudentsActions from './students.actions';

/**
 * Effects de Students
 *
 * EFFECTS:
 * - Manejan side effects (llamadas HTTP, navegación, localStorage, etc.)
 * - Escuchan acciones y pueden disparar nuevas acciones
 * - Usan operadores RxJS para manejar flujos asíncronos
 */

@Injectable()
export class StudentsEffects {
  /**
   * Effect: Cargar todos los estudiantes
   * Escucha: loadStudents
   * Dispara: loadStudentsSuccess o loadStudentsFailure
   */
  loadStudents$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StudentsActions.loadStudents),
      switchMap(() =>
        this.studentsService.getAll().pipe(
          map(students => StudentsActions.loadStudentsSuccess({ students })),
          catchError(error =>
            of(StudentsActions.loadStudentsFailure({ error: error.message }))
          )
        )
      )
    )
  );

  /**
   * Effect: Crear un estudiante
   * Escucha: createStudent
   * Dispara: createStudentSuccess o createStudentFailure
   */
  createStudent$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StudentsActions.createStudent),
      switchMap(({ student }) =>
        this.studentsService.add(student as Student).pipe(
          map(newStudent => StudentsActions.createStudentSuccess({ student: newStudent })),
          catchError(error =>
            of(StudentsActions.createStudentFailure({ error: error.message }))
          )
        )
      )
    )
  );

  /**
   * Effect: Actualizar un estudiante
   * Escucha: updateStudent
   * Dispara: updateStudentSuccess o updateStudentFailure
   */
  updateStudent$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StudentsActions.updateStudent),
      switchMap(({ id, student }) => {
        const updatedStudent = { ...student, id } as Student;
        return this.studentsService.update(updatedStudent).pipe(
          map(student => StudentsActions.updateStudentSuccess({ student })),
          catchError(error =>
            of(StudentsActions.updateStudentFailure({ error: error.message }))
          )
        );
      })
    )
  );

  /**
   * Effect: Eliminar un estudiante
   * Escucha: deleteStudent
   * Dispara: deleteStudentSuccess o deleteStudentFailure
   */
  deleteStudent$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StudentsActions.deleteStudent),
      switchMap(({ id }) =>
        this.studentsService.delete(id).pipe(
          map(() => StudentsActions.deleteStudentSuccess({ id })),
          catchError(error =>
            of(StudentsActions.deleteStudentFailure({ error: error.message }))
          )
        )
      )
    )
  );

  /**
   * Effect: Cargar un estudiante por ID
   * Escucha: loadStudentById
   * Dispara: loadStudentByIdSuccess o loadStudentByIdFailure
   */
  loadStudentById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StudentsActions.loadStudentById),
      switchMap(({ id }) =>
        this.studentsService.getById(id).pipe(
          map(student => {
            if (!student) {
              throw new Error(`Student with id ${id} not found`);
            }
            return StudentsActions.loadStudentByIdSuccess({ student });
          }),
          catchError(error =>
            of(StudentsActions.loadStudentByIdFailure({ error: error.message }))
          )
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private studentsService: StudentsService
  ) {}
}
