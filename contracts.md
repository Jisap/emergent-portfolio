# Contratos de API - Portfolio Sales Assistant

## 1. Datos Mockeados en mock.js

Actualmente en `/app/frontend/src/data/mock.js`:
- `personalInfo` - Información personal del profesional
- `experience` - Array de experiencia laboral
- `skills` - Habilidades técnicas, soft skills e idiomas
- `achievements` - Logros destacados con métricas
- `testimonials` - Testimonios de clientes
- `caseStudies` - Casos de éxito
- `education` - Formación académica
- `certifications` - Certificaciones profesionales

## 2. API Endpoints a Implementar

### 2.1 Información Personal
**GET /api/profile**
- Devuelve información personal del profesional
- Response: `personalInfo` object

**PUT /api/profile**
- Actualiza información personal
- Body: `personalInfo` object
- Response: Updated `personalInfo`

### 2.2 Experiencia Profesional
**GET /api/experience**
- Devuelve array de experiencia laboral
- Response: Array de `experience` objects

**POST /api/experience**
- Crea nueva experiencia laboral
- Body: `experience` object
- Response: Created `experience` object

**PUT /api/experience/:id**
- Actualiza experiencia existente
- Body: `experience` object
- Response: Updated `experience` object

**DELETE /api/experience/:id**
- Elimina experiencia
- Response: Success message

### 2.3 Habilidades
**GET /api/skills**
- Devuelve objeto con todas las habilidades
- Response: `skills` object (technical, soft, languages)

**PUT /api/skills**
- Actualiza habilidades completas
- Body: `skills` object
- Response: Updated `skills` object

### 2.4 Logros
**GET /api/achievements**
- Devuelve array de logros
- Response: Array de `achievements` objects

**PUT /api/achievements**
- Actualiza logros
- Body: Array de `achievements` objects
- Response: Updated achievements

### 2.5 Testimonios
**GET /api/testimonials**
- Devuelve array de testimonios
- Response: Array de `testimonials` objects

**POST /api/testimonials**
- Crea nuevo testimonio
- Body: `testimonial` object
- Response: Created `testimonial` object

**DELETE /api/testimonials/:id**
- Elimina testimonio
- Response: Success message

### 2.6 Casos de Éxito
**GET /api/case-studies**
- Devuelve array de casos de éxito
- Response: Array de `caseStudies` objects

**POST /api/case-studies**
- Crea nuevo caso de éxito
- Body: `caseStudy` object
- Response: Created `caseStudy` object

**PUT /api/case-studies/:id**
- Actualiza caso de éxito
- Body: `caseStudy` object
- Response: Updated `caseStudy` object

**DELETE /api/case-studies/:id**
- Elimina caso de éxito
- Response: Success message

### 2.7 Educación y Certificaciones
**GET /api/education**
- Devuelve objeto con educación y certificaciones
- Response: `{ education: [], certifications: [] }`

**PUT /api/education**
- Actualiza educación y certificaciones
- Body: `{ education: [], certifications: [] }`
- Response: Updated data

### 2.8 Formulario de Contacto
**POST /api/contact**
- Envía mensaje de contacto
- Body: `{ name, email, subject, message }`
- Response: Success message

## 3. Modelos de Base de Datos (MongoDB)

### Portfolio Model
```python
{
  "_id": ObjectId,
  "personalInfo": {
    "name": str,
    "title": str,
    "location": str,
    "email": str,
    "phone": str,
    "linkedin": str,
    "photo": str,
    "summary": str
  },
  "experience": [
    {
      "id": int,
      "company": str,
      "position": str,
      "period": str,
      "location": str,
      "description": str,
      "achievements": [str],
      "technologies": [str]
    }
  ],
  "skills": {
    "technical": [{"name": str, "level": int}],
    "soft": [{"name": str, "level": int}],
    "languages": [{"name": str, "level": str}]
  },
  "achievements": [
    {
      "id": int,
      "title": str,
      "metric": str,
      "description": str,
      "icon": str
    }
  ],
  "caseStudies": [
    {
      "id": int,
      "title": str,
      "client": str,
      "challenge": str,
      "solution": str,
      "result": str,
      "image": str
    }
  ],
  "testimonials": [
    {
      "id": int,
      "name": str,
      "position": str,
      "company": str,
      "content": str,
      "rating": int,
      "avatar": str
    }
  ],
  "education": [
    {
      "id": int,
      "degree": str,
      "institution": str,
      "period": str,
      "description": str
    }
  ],
  "certifications": [str],
  "created_at": datetime,
  "updated_at": datetime
}
```

### Contact Messages Model
```python
{
  "_id": ObjectId,
  "name": str,
  "email": str,
  "subject": str,
  "message": str,
  "created_at": datetime,
  "read": bool
}
```

## 4. Plan de Integración Frontend-Backend

### Fase 1: Inicialización de Datos
1. Crear script de seed para poblar DB con datos de mock.js
2. Implementar endpoints GET para todas las secciones
3. Actualizar componentes para usar API en lugar de mock.js

### Fase 2: CRUD Operations
1. Implementar endpoints POST/PUT/DELETE
2. Agregar manejo de errores en frontend
3. Agregar toasts de confirmación para operaciones

### Fase 3: Formulario de Contacto
1. Implementar endpoint POST /api/contact
2. Integrar con formulario existente
3. Agregar validaciones y feedback

## 5. Archivos a Modificar

### Backend (Nuevos):
- `/app/backend/models/portfolio.py` - Modelos Pydantic
- `/app/backend/routes/portfolio.py` - Endpoints de portfolio
- `/app/backend/routes/contact.py` - Endpoint de contacto
- `/app/backend/seed_data.py` - Script para inicializar DB

### Backend (Modificar):
- `/app/backend/server.py` - Incluir nuevas rutas

### Frontend (Modificar):
- `/app/frontend/src/services/api.js` - Nueva capa de servicios API
- Componentes individuales para usar API en lugar de mock.js

## 6. Notas de Implementación

- Usar async/await para todas las operaciones de DB
- Implementar manejo de errores consistente
- Validar datos con Pydantic models
- CORS ya está configurado en server.py
- Mantener mock.js como fallback durante desarrollo
