import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, forkJoin, BehaviorSubject } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { Enrollment, EnrollmentWithDetails } from '../../models/enrollment.model';
import { StudentsService } from '../students/students';
import { CoursesService } from '../courses/courses';

/**
 * Servicio para gestionar la lógica de negocio de inscripciones
 * Maneja las operaciones CRUD de inscripciones y las relaciones entre estudiantes y cursos
 *
 * Carga los datos iniciales desde assets/db.json y los mantiene en memoria
 * Los cambios se mantienen solo durante la sesión (se pierden al recargar)
 *
 * PERMISOS:
 * - Administrador: Puede crear y eliminar inscripciones
 * - Usuario: Puede crear y eliminar inscripciones
 * Ambos roles tienen acceso a estas funcionalidades según los requisitos
 */
@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  /**
   * Array privado que almacena las inscripciones en memoria
   */
  private enrollments: Enrollment[] = [];

  /**
   * BehaviorSubject para manejar el estado de carga
   */
  private loaded$ = new BehaviorSubject<boolean>(false);

  constructor(
    private http: HttpClient,
    private studentsService: StudentsService,
    private coursesService: CoursesService
  ) {
    this.loadInitialData();
  }

  /**
   * Carga los datos iniciales desde assets/db.json
   */
  private loadInitialData(): void {
    this.http.get<{ enrollments: any[] }>('assets/db.json').subscribe({
      next: (data) => {
        this.enrollments = data.enrollments.map(enrollment => ({
          ...enrollment,
          enrollmentDate: new Date(enrollment.enrollmentDate)
        }));
        this.loaded$.next(true);
      },
      error: (error) => {
        console.error('Error cargando datos iniciales:', error);
        this.enrollments = [];
        this.loaded$.next(true);
      }
    });
  }

  /**
   * Obtiene todas las inscripciones
   * @returns Observable con un array de todas las inscripciones
   */
  getAll(): Observable<Enrollment[]> {
    return of([...this.enrollments]);
  }

  /**
   * Obtiene todas las inscripciones con información detallada de estudiante y curso
   * @returns Observable con un array de inscripciones con detalles completos
   */
  getAllWithDetails(): Observable<EnrollmentWithDetails[]> {
    const enrollmentsWithDetails: EnrollmentWithDetails[] = [];

    this.studentsService.getAll().subscribe(students => {
      this.coursesService.getAll().subscribe(courses => {
        this.enrollments.forEach(enrollment => {
          const student = students.find(s => s.id === enrollment.studentId);
          const course = courses.find(c => c.id === enrollment.courseId);

          enrollmentsWithDetails.push({
            ...enrollment,
            studentName: student ? `${student.firstName} ${student.lastName}` : 'Desconocido',
            studentEmail: student?.email,
            courseName: course?.name,
            courseDescription: course?.description
          });
        });
      });
    });

    return of(enrollmentsWithDetails);
  }

  /**
   * Obtiene una inscripción específica por su ID
   * @param id - ID de la inscripción a buscar
   * @returns Observable con la inscripción encontrada o undefined
   */
  getById(id: number): Observable<Enrollment | undefined> {
    return of(this.enrollments.find(e => e.id === id));
  }

  /**
   * Obtiene todas las inscripciones de un estudiante específico
   * @param studentId - ID del estudiante
   * @returns Observable con un array de inscripciones del estudiante
   */
  getByStudentId(studentId: number): Observable<Enrollment[]> {
    return of(this.enrollments.filter(e => e.studentId === studentId));
  }

  /**
   * Obtiene todas las inscripciones de un curso específico
   * @param courseId - ID del curso
   * @returns Observable con un array de inscripciones del curso
   */
  getByCourseId(courseId: number): Observable<Enrollment[]> {
    return of(this.enrollments.filter(e => e.courseId === courseId));
  }

  /**
   * Obtiene los IDs de cursos en los que está inscrito un estudiante
   * @param studentId - ID del estudiante
   * @returns Observable con un array de IDs de cursos
   */
  getCourseIdsByStudentId(studentId: number): Observable<number[]> {
    return this.getByStudentId(studentId).pipe(
      map(enrollments => enrollments.map(e => e.courseId))
    );
  }

  /**
   * Obtiene los IDs de estudiantes inscritos en un curso
   * @param courseId - ID del curso
   * @returns Observable con un array de IDs de estudiantes
   */
  getStudentIdsByCourseId(courseId: number): Observable<number[]> {
    return this.getByCourseId(courseId).pipe(
      map(enrollments => enrollments.map(e => e.studentId))
    );
  }

  /**
   * Verifica si un estudiante ya está inscrito en un curso
   * @param studentId - ID del estudiante
   * @param courseId - ID del curso
   * @returns Observable con true si ya está inscrito, false si no
   */
  isEnrolled(studentId: number, courseId: number): Observable<boolean> {
    const exists = this.enrollments.some(
      e => e.studentId === studentId && e.courseId === courseId
    );
    return of(exists);
  }

  /**
   * Inscribe un estudiante a un curso
   * @param studentId - ID del estudiante
   * @param courseId - ID del curso
   * @returns Observable con la inscripción creada
   */
  enroll(studentId: number, courseId: number): Observable<Enrollment> {
    // Verificar si ya está inscrito
    const alreadyEnrolled = this.enrollments.some(
      e => e.studentId === studentId && e.courseId === courseId
    );

    if (alreadyEnrolled) {
      throw new Error('El estudiante ya está inscrito en este curso');
    }

    const newEnrollment: Enrollment = {
      id: Date.now(),
      studentId,
      courseId,
      enrollmentDate: new Date()
    };

    this.enrollments.push(newEnrollment);
    return of(newEnrollment);
  }

  /**
   * Elimina una inscripción específica
   * @param id - ID de la inscripción a eliminar
   * @returns Observable<void> que se completa cuando la operación termina
   */
  delete(id: number): Observable<void> {
    this.enrollments = this.enrollments.filter(e => e.id !== id);
    return of(undefined);
  }

  /**
   * Elimina una inscripción basada en studentId y courseId
   * @param studentId - ID del estudiante
   * @param courseId - ID del curso
   * @returns Observable<void> que se completa cuando la operación termina
   */
  unenroll(studentId: number, courseId: number): Observable<void> {
    this.enrollments = this.enrollments.filter(
      e => !(e.studentId === studentId && e.courseId === courseId)
    );
    return of(undefined);
  }

  /**
   * Elimina todas las inscripciones de un estudiante
   * Útil cuando se elimina un estudiante
   * @param studentId - ID del estudiante
   * @returns Observable<void> que se completa cuando la operación termina
   */
  deleteByStudentId(studentId: number): Observable<void> {
    this.enrollments = this.enrollments.filter(e => e.studentId !== studentId);
    return of(undefined);
  }

  /**
   * Elimina todas las inscripciones de un curso
   * Útil cuando se elimina un curso
   * @param courseId - ID del curso
   * @returns Observable<void> que se completa cuando la operación termina
   */
  deleteByCourseId(courseId: number): Observable<void> {
    this.enrollments = this.enrollments.filter(e => e.courseId !== courseId);
    return of(undefined);
  }
}
