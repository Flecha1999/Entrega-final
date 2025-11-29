# Sistema de Permisos y Autenticación

## Descripción General

Se ha implementado un sistema completo de autenticación y autorización con dos perfiles de usuario: **Administrador** y **Usuario**.

## Perfiles de Usuario

### 1. Perfil Administrador (ADMIN)

**Credenciales de acceso:**
- Usuario: `admin`
- Contraseña: `admin123`

**Permisos:**
- ✅ Listar estudiantes
- ✅ Crear, editar y eliminar estudiantes
- ✅ Listar cursos
- ✅ Crear, editar y eliminar cursos
- ✅ Listar inscripciones
- ✅ Crear y eliminar inscripciones
- ✅ **Gestión completa de usuarios**:
  - Crear nuevos usuarios
  - Editar usuarios existentes
  - Eliminar usuarios
  - Cambiar roles de usuarios
  - Activar/desactivar usuarios

### 2. Perfil Usuario (USER)

**Credenciales de acceso:**
- Usuario: `usuario`
- Contraseña: `usuario123`

**Permisos:**
- ✅ Listar estudiantes (solo lectura)
- ✅ Listar cursos (solo lectura)
- ✅ **Gestión de inscripciones**:
  - Ver inscripciones
  - Agregar estudiantes a cursos
  - Eliminar inscripciones de estudiantes
- ❌ **NO puede** crear, editar o eliminar estudiantes
- ❌ **NO puede** crear, editar o eliminar cursos
- ❌ **NO puede** gestionar usuarios

## Estructura del Sistema

### Servicios Implementados

#### AuthService (`src/app/core/services/auth/auth.service.ts`)
Servicio principal de autenticación que maneja:
- Login/Logout
- Gestión de sesión (localStorage)
- Verificación de roles
- CRUD de usuarios (solo admin)

#### Guards de Seguridad

1. **authGuard** (`src/app/core/guards/auth.guard.ts`)
   - Verifica que el usuario esté autenticado
   - Redirige a `/auth/login` si no está autenticado

2. **adminGuard** (`src/app/core/guards/admin.guard.ts`)
   - Verifica que el usuario sea administrador
   - Redirige a `/students` si no tiene permisos

### Modelos

**UserRole** (`src/app/core/models/user.model.ts`)
```typescript
enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}
```

**User Interface**
```typescript
interface User {
  id: number;
  username: string;
  password: string;
  fullName: string;
  email: string;
  role: UserRole;
  active: boolean;
}
```

## Rutas y Protección

### Rutas Públicas
- `/auth/login` - Página de inicio de sesión

### Rutas Protegidas (Requieren autenticación)
- `/students` - Lista de estudiantes (todos)
- `/students/new` - Crear estudiante (solo admin) ⚠️
- `/students/edit/:id` - Editar estudiante (solo admin) ⚠️
- `/courses` - Lista de cursos (todos)
- `/courses/new` - Crear curso (solo admin) ⚠️
- `/courses/edit/:id` - Editar curso (solo admin) ⚠️

### Rutas Solo Administrador
- `/auth/users` - Lista de usuarios ⚠️
- `/auth/users/new` - Crear usuario ⚠️
- `/auth/users/edit/:id` - Editar usuario ⚠️

## Componentes Principales

### 1. Login Component
**Ubicación:** `src/app/featured/auth/login/`

Características:
- Formulario reactivo con validaciones
- Muestra credenciales de prueba
- Redirección automática según rol

### 2. Users List Component
**Ubicación:** `src/app/featured/auth/users-list/`

Características:
- Tabla con todos los usuarios
- Botones de editar y eliminar
- Indicadores visuales de rol y estado

### 3. User Form Component
**Ubicación:** `src/app/featured/auth/user-form/`

Características:
- Creación y edición de usuarios
- Validaciones de formulario
- Selección de rol
- Toggle de estado activo/inactivo

## Navegación

### Barra de Navegación (Navbar)

**Visible para todos los usuarios autenticados:**
- Alumnos
- Cursos

**Solo visible para administradores:**
- Usuarios (gestión de usuarios)

**Información de usuario:**
- Nombre completo
- Rol (Admin/Usuario)
- Botón de cerrar sesión

## Flujo de Autenticación

1. Usuario ingresa credenciales en `/auth/login`
2. AuthService valida las credenciales
3. Si son correctas:
   - Guarda usuario en localStorage
   - Emite usuario en BehaviorSubject
   - Redirige a `/students`
4. Si son incorrectas:
   - Muestra mensaje de error

## Flujo de Autorización

### Para rutas protegidas:
1. Usuario intenta acceder a una ruta
2. `authGuard` verifica si está autenticado
3. Si no está autenticado → redirige a `/auth/login`
4. Si está autenticado → permite acceso

### Para rutas de administrador:
1. Usuario intenta acceder a ruta admin
2. `adminGuard` verifica autenticación
3. `adminGuard` verifica rol ADMIN
4. Si no es admin → redirige a `/students` con alerta
5. Si es admin → permite acceso

## Seguridad Implementada

### Frontend
- ✅ Guards en rutas
- ✅ Ocultamiento de botones según permisos
- ✅ Validaciones en métodos de componentes
- ✅ Persistencia de sesión en localStorage

### Validaciones en Servicios
- ✅ AuthService valida rol antes de operaciones CRUD de usuarios
- ✅ Mensajes de error apropiados
- ✅ Prevención de auto-eliminación de admin

## Mejoras Futuras Recomendadas

### Backend
- [ ] Implementar API REST real
- [ ] Hashear contraseñas (bcrypt)
- [ ] Tokens JWT para sesiones
- [ ] Refresh tokens
- [ ] Rate limiting

### Frontend
- [ ] Interceptor HTTP para agregar tokens
- [ ] Manejo global de errores
- [ ] Expiración de sesión
- [ ] Recordar sesión (checkbox)
- [ ] Recuperación de contraseña

### Funcionalidades
- [ ] Cambio de contraseña
- [ ] Perfil de usuario
- [ ] Historial de actividad
- [ ] Permisos más granulares
- [ ] Roles personalizados

## Cómo Probar el Sistema

### Escenario 1: Login como Administrador
1. Ir a `http://localhost:4200/auth/login`
2. Ingresar: `admin` / `admin123`
3. Verificar que se muestra el menú "Usuarios"
4. Verificar botones de crear/editar/eliminar en Alumnos y Cursos
5. Acceder a `/auth/users` para gestionar usuarios

### Escenario 2: Login como Usuario Regular
1. Cerrar sesión si está autenticado
2. Ir a `http://localhost:4200/auth/login`
3. Ingresar: `usuario` / `usuario123`
4. Verificar que NO se muestra el menú "Usuarios"
5. Verificar que NO hay botones de crear/editar/eliminar
6. Intentar acceder a `/auth/users` (debe redirigir con alerta)

### Escenario 3: Protección de Rutas
1. Cerrar sesión
2. Intentar acceder directamente a `/students`
3. Debe redirigir a `/auth/login`
4. Login como usuario regular
5. Intentar acceder a `/students/new` directamente
6. Debe redirigir con alerta de "acceso denegado"

## Archivos Creados/Modificados

### Nuevos Archivos
```
src/app/core/models/user.model.ts
src/app/core/services/auth/auth.service.ts
src/app/core/guards/auth.guard.ts
src/app/core/guards/admin.guard.ts
src/app/featured/auth/login/login.ts
src/app/featured/auth/login/login.html
src/app/featured/auth/login/login.css
src/app/featured/auth/users-list/users-list.ts
src/app/featured/auth/users-list/users-list.html
src/app/featured/auth/users-list/users-list.css
src/app/featured/auth/user-form/user-form.ts
src/app/featured/auth/user-form/user-form.html
src/app/featured/auth/user-form/user-form.css
```

### Archivos Modificados
```
src/app/app-routing-module.ts
src/app/app-module.ts
src/app/app.ts
src/app/app.html
src/app/app.css
src/app/featured/auth/auth-module.ts
src/app/featured/auth/auth-routing-module.ts
src/app/featured/students/students-routing-module.ts
src/app/featured/students/students/students.ts
src/app/featured/students/students/students.html
src/app/featured/courses/courses-routing-module.ts
src/app/featured/courses/courses-list/courses-list.component.ts
src/app/featured/courses/courses-list/courses-list.component.html
```

## Soporte

Para cualquier duda o problema, revisar los comentarios en el código que explican cada funcionalidad en detalle.
