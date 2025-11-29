import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentsService } from '../../../core/services/students/students';
import { Student } from '../../../core/services/courses/model/students';

/**
 * Componente de formulario para crear y editar estudiantes
 * Maneja la validación de datos básicos del estudiante
 * NOTA: Las inscripciones a cursos se manejan en el módulo de Enrollments
 */
@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  standalone: false,
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {
  /** Formulario reactivo para manejar los datos del estudiante */
  studentForm!: FormGroup;

  /** Indica si estamos en modo edición (true) o creación (false) */
  isEditMode = false;

  /** ID del estudiante cuando estamos en modo edición */
  studentId?: number;

  constructor(
    private fb: FormBuilder,
    private studentsService: StudentsService,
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

    // Verificamos si hay un ID en la URL (ruta: /students/edit/:id)
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      // Si hay ID, estamos en modo edición
      this.isEditMode = true;
      this.studentId = +id; // El + convierte el string a número
      this.loadStudent(this.studentId); // Cargamos los datos del estudiante
    }
    // Si no hay ID, el formulario queda vacío para crear un nuevo estudiante
  }

  /**
   * Inicializa el formulario con sus campos y validaciones
   * Cada campo tiene validadores específicos según los requisitos
   */
  initForm(): void {
    this.studentForm = this.fb.group({
      // Nombre: requerido y mínimo 2 caracteres
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      // Apellido: requerido y mínimo 2 caracteres
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      // Email: requerido y debe ser un email válido
      email: ['', [Validators.required, Validators.email]]
    });
  }

  /**
   * Carga los datos de un estudiante existente en el formulario
   * @param id - ID del estudiante a cargar
   */
  loadStudent(id: number): void {
    this.studentsService.getById(id).subscribe(student => {
      if (student) {
        // patchValue actualiza solo los campos especificados del formulario
        this.studentForm.patchValue({
          firstName: student.firstName,
          lastName: student.lastName,
          email: student.email
        });
      }
    });
  }

  /**
   * Maneja el envío del formulario
   * Valida los datos y llama al servicio correspondiente (crear o actualizar)
   */
  onSubmit(): void {
    // Si el formulario es inválido, marcamos todos los campos como "tocados"
    // para mostrar los mensajes de error
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return; // No continuamos con el envío
    }

    // Obtenemos los valores del formulario
    const formValue = this.studentForm.value;

    // Construimos el objeto Student con los datos del formulario
    const student: Student = {
      id: this.studentId || 0, // Si no hay ID, será 0 (el servicio lo asignará)
      firstName: formValue.firstName,
      lastName: formValue.lastName,
      email: formValue.email
    };

    // Dependiendo del modo, actualizamos o creamos
    if (this.isEditMode) {
      // Modo edición: actualizamos el estudiante existente
      this.studentsService.update(student).subscribe(() => {
        // Cuando termine, navegamos de vuelta a la lista
        this.router.navigate(['/students']);
      });
    } else {
      // Modo creación: agregamos un nuevo estudiante
      this.studentsService.add(student).subscribe(() => {
        this.router.navigate(['/students']);
      });
    }
  }

  /**
   * Cancela la operación y vuelve a la lista de estudiantes
   * No guarda ningún cambio
   */
  onCancel(): void {
    this.router.navigate(['/students']);
  }

  /**
   * Obtiene el mensaje de error apropiado para un campo específico
   * @param fieldName - Nombre del campo del formulario
   * @returns Mensaje de error en español
   */
  getErrorMessage(fieldName: string): string {
    const control = this.studentForm.get(fieldName);

    // Verificamos qué tipo de error tiene el campo
    if (control?.hasError('required')) {
      return 'Este campo es requerido';
    }
    if (control?.hasError('minlength')) {
      // Obtenemos la longitud mínima requerida del validador
      const minLength = control.errors?.['minlength'].requiredLength;
      return `Mínimo ${minLength} caracteres`;
    }
    if (control?.hasError('email')) {
      return 'Email inválido';
    }
    return '';
  }
}
