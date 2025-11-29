import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursesService } from '../../../core/services/courses/courses';
import { Course, CourseStatus } from '../../../core/services/courses/model/course';

/**
 * Componente de formulario para crear y editar cursos
 * Maneja la validación de datos y la navegación
 */
@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html',
  standalone: false,
  styleUrls: ['./course-form.component.css']
})
export class CourseFormComponent implements OnInit {
  /** Formulario reactivo para manejar los datos del curso */
  courseForm!: FormGroup;

  /** Indica si estamos en modo edición (true) o creación (false) */
  isEditMode = false;

  /** ID del curso cuando estamos en modo edición */
  courseId?: number;

  /** Array con todos los estados posibles de un curso (SCHEDULED, STARTED, COMPLETED) */
  courseStatuses = Object.values(CourseStatus);

  constructor(
    private fb: FormBuilder,
    private coursesService: CoursesService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  /**
   * Método del ciclo de vida de Angular
   * Se ejecuta cuando el componente se inicializa
   */
  ngOnInit(): void {
    // Primero inicializamos el formulario con sus validaciones
    this.initForm();

    // Verificamos si hay un ID en la URL (ruta: /courses/edit/:id)
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      // Si hay ID, estamos en modo edición
      this.isEditMode = true;
      this.courseId = +id; // El + convierte el string a número
      this.loadCourse(this.courseId); // Cargamos los datos del curso
    }
    // Si no hay ID, el formulario queda vacío para crear un nuevo curso
  }

  /**
   * Inicializa el formulario con sus campos y validaciones
   * Cada campo tiene validadores específicos según los requisitos
   */
  initForm(): void {
    this.courseForm = this.fb.group({
      // Nombre: requerido y mínimo 3 caracteres
      name: ['', [Validators.required, Validators.minLength(3)]],
      // Descripción: requerida y mínimo 10 caracteres
      description: ['', [Validators.required, Validators.minLength(10)]],
      // Fecha de inicio: requerida
      beginDate: ['', Validators.required],
      // Fecha de fin: requerida
      endDate: ['', Validators.required],
      // Estado: requerido, valor por defecto SCHEDULED
      status: [CourseStatus.SCHEDULED, Validators.required]
    });
  }

  /**
   * Carga los datos de un curso existente en el formulario
   * @param id - ID del curso a cargar
   */
  loadCourse(id: number): void {
    this.coursesService.getById(id).subscribe(course => {
      if (course) {
        // patchValue actualiza solo los campos especificados del formulario
        this.courseForm.patchValue({
          name: course.name,
          description: course.description,
          // Las fechas deben convertirse al formato que espera el input type="date"
          beginDate: this.formatDateForInput(course.beginDate),
          endDate: this.formatDateForInput(course.endDate),
          status: course.status
        });
      }
    });
  }

  /**
   * Convierte un objeto Date al formato requerido por el input HTML type="date"
   * El formato debe ser: YYYY-MM-DD
   * @param date - Fecha a formatear
   * @returns String en formato YYYY-MM-DD
   */
  formatDateForInput(date: Date): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0'); // +1 porque los meses van de 0-11
    const day = String(d.getDate()).padStart(2, '0'); // padStart rellena con 0 si es necesario
    return `${year}-${month}-${day}`;
  }

  /**
   * Maneja el envío del formulario
   * Valida los datos y llama al servicio correspondiente (crear o actualizar)
   */
  onSubmit(): void {
    // Si el formulario es inválido, marcamos todos los campos como "tocados"
    // para mostrar los mensajes de error
    if (this.courseForm.invalid) {
      this.courseForm.markAllAsTouched();
      return; // No continuamos con el envío
    }

    // Obtenemos los valores del formulario
    const formValue = this.courseForm.value;

    // Construimos el objeto Course con los datos del formulario
    const course: Course = {
      id: this.courseId || 0, // Si no hay ID, será 0 (el servicio lo asignará)
      name: formValue.name,
      description: formValue.description,
      beginDate: new Date(formValue.beginDate), // Convertimos el string a Date
      endDate: new Date(formValue.endDate),
      status: formValue.status
    };

    // Dependiendo del modo, actualizamos o creamos
    if (this.isEditMode) {
      // Modo edición: actualizamos el curso existente
      this.coursesService.update(course).subscribe(() => {
        // Cuando termine, navegamos de vuelta a la lista
        this.router.navigate(['/courses']);
      });
    } else {
      // Modo creación: agregamos un nuevo curso
      this.coursesService.add(course).subscribe(() => {
        this.router.navigate(['/courses']);
      });
    }
  }

  /**
   * Cancela la operación y vuelve a la lista de cursos
   * No guarda ningún cambio
   */
  onCancel(): void {
    this.router.navigate(['/courses']);
  }

  /**
   * Obtiene el mensaje de error apropiado para un campo específico
   * @param fieldName - Nombre del campo del formulario
   * @returns Mensaje de error en español
   */
  getErrorMessage(fieldName: string): string {
    const control = this.courseForm.get(fieldName);

    // Verificamos qué tipo de error tiene el campo
    if (control?.hasError('required')) {
      return 'Este campo es requerido';
    }
    if (control?.hasError('minlength')) {
      // Obtenemos la longitud mínima requerida del validador
      const minLength = control.errors?.['minlength'].requiredLength;
      return `Mínimo ${minLength} caracteres`;
    }
    return '';
  }
}
