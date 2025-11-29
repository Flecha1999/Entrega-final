import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, forkJoin } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { StudentsService } from '../../../core/services/students/students';
import { CoursesService } from '../../../core/services/courses/courses';
import { EnrollmentService } from '../../../core/services/enrollment/enrollment.service';
import { Student } from '../../../core/services/courses/model/students';
import { Course } from '../../../core/services/courses/model/course';

/**
 * Componente para mostrar el detalle completo de un estudiante
 * Incluye información personal y cursos en los que está inscrito
 */
@Component({
  selector: 'app-student-detail',
  templateUrl: './student-detail.component.html',
  standalone: false,
  styleUrls: ['./student-detail.component.css']
})
export class StudentDetailComponent implements OnInit, OnDestroy {
  student: Student | null = null;
  enrolledCourses: Course[] = [];
  loading = true;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentsService: StudentsService,
    private coursesService: CoursesService,
    private enrollmentService: EnrollmentService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadStudentDetail(+id);
    } else {
      this.router.navigate(['/students']);
    }
  }

  /**
   * Carga la información completa del estudiante y sus cursos
   */
  loadStudentDetail(studentId: number): void {
    forkJoin({
      student: this.studentsService.getById(studentId),
      allCourses: this.coursesService.getAll(),
      courseIds: this.enrollmentService.getCourseIdsByStudentId(studentId)
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: ({ student, allCourses, courseIds }) => {
          if (!student) {
            alert('Estudiante no encontrado');
            this.router.navigate(['/students']);
            return;
          }

          this.student = student;
          this.enrolledCourses = allCourses.filter(course =>
            courseIds.includes(course.id)
          );
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando detalle del estudiante:', error);
          this.loading = false;
        }
      });
  }

  /**
   * Navega al formulario de edición del estudiante
   */
  editStudent(): void {
    if (this.student) {
      this.router.navigate(['/students/edit', this.student.id]);
    }
  }

  /**
   * Navega a la lista de inscripciones
   */
  manageEnrollments(): void {
    this.router.navigate(['/enrollments']);
  }

  /**
   * Desinscribe al estudiante de un curso específico
   */
  unenrollFromCourse(courseId: number): void {
    if (!this.student) return;

    const confirmed = confirm('¿Está seguro de eliminar esta inscripción?');
    if (!confirmed) return;

    this.enrollmentService.unenroll(this.student.id, courseId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        // Recargar la información
        this.loadStudentDetail(this.student!.id);
      });
  }

  /**
   * Regresa a la lista de estudiantes
   */
  goBack(): void {
    this.router.navigate(['/students']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
