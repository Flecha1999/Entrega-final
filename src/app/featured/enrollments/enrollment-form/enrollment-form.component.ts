import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EnrollmentService } from '../../../core/services/enrollment/enrollment.service';
import { StudentsService } from '../../../core/services/students/students';
import { CoursesService } from '../../../core/services/courses/courses';
import { Student } from '../../../core/services/courses/model/students';
import { Course } from '../../../core/services/courses/model/course';

/**
 * Componente para crear una nueva inscripción
 * Permite inscribir un estudiante a un curso
 *
 * PERMISOS:
 * - Administrador: Puede crear inscripciones
 * - Usuario: Puede crear inscripciones
 */
@Component({
  selector: 'app-enrollment-form',
  templateUrl: './enrollment-form.component.html',
  standalone: false,
  styleUrls: ['./enrollment-form.component.css']
})
export class EnrollmentFormComponent implements OnInit, OnDestroy {
  enrollmentForm: FormGroup;
  students: Student[] = [];
  courses: Course[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private enrollmentService: EnrollmentService,
    private studentsService: StudentsService,
    private coursesService: CoursesService,
    private router: Router
  ) {
    this.enrollmentForm = this.fb.group({
      studentId: ['', Validators.required],
      courseId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadStudents();
    this.loadCourses();
  }

  /**
   * Carga la lista de estudiantes para el select
   */
  loadStudents(): void {
    this.studentsService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe(students => {
        this.students = students;
      });
  }

  /**
   * Carga la lista de cursos para el select
   */
  loadCourses(): void {
    this.coursesService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe(courses => {
        this.courses = courses;
      });
  }

  /**
   * Guarda la nueva inscripción
   */
  onSubmit(): void {
    if (this.enrollmentForm.invalid) {
      alert('Por favor complete todos los campos requeridos');
      return;
    }

    const { studentId, courseId } = this.enrollmentForm.value;

    try {
      this.enrollmentService.enroll(studentId, courseId)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            alert('Inscripción creada exitosamente');
            this.router.navigate(['/enrollments']);
          },
          error: (error) => {
            alert(error.message || 'Error al crear la inscripción');
          }
        });
    } catch (error: any) {
      alert(error.message || 'Error al crear la inscripción');
    }
  }

  /**
   * Cancela y regresa a la lista de inscripciones
   */
  onCancel(): void {
    this.router.navigate(['/enrollments']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
