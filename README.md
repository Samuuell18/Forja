# Forja · app de entrenamiento

[![CI](https://github.com/Samuuell18/proyecto-saas-usuarios/actions/workflows/ci.yml/badge.svg)](https://github.com/Samuuell18/proyecto-saas-usuarios/actions/workflows/ci.yml)
![Node 22](https://img.shields.io/badge/Node.js-22-339933?logo=nodedotjs&logoColor=white)
![MongoDB Atlas](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
[![Demo](https://img.shields.io/badge/demo-en%20producción-1F3A5F)](https://forja-ykwq.onrender.com)

Aplicación web para **planificar rutinas, registrar cada serie en el gimnasio y ver el progreso**. Se instala en el móvil como una app (PWA) y está desplegada en producción.

**Demo:** [forja-ykwq.onrender.com](https://forja-ykwq.onrender.com) (capa gratuita de Render: la primera carga puede tardar unos segundos).

## Qué hace

- **Rutinas:** catálogo de 179 ejercicios en 13 grupos musculares, ejercicios propios y rutinas con series, repeticiones y descanso.
- **Entrenar:** cada serie se marca al momento, con lo que hiciste la vez anterior como referencia, y un temporizador de descanso que avisa con una notificación aunque el móvil esté bloqueado.
- **Progreso:** historial serie a serie, volumen por semana, récords y evolución de cada ejercicio.
- **Cuenta:** registro con confirmación por correo, login con Google, recuperación de contraseña, descarga de tus datos y tema claro u oscuro.

## Tecnologías

| Capa | Tecnología |
|---|---|
| Backend | Node.js 22, Express 5, API REST |
| Base de datos | MongoDB Atlas (driver oficial) |
| Frontend | HTML, CSS y JavaScript sin frameworks, PWA con service worker |
| Autenticación | Sesiones en servidor (express-session + connect-mongo), bcrypt, OAuth con Google |
| Servicios | Correo transaccional (Brevo), notificaciones Web Push |
| Calidad | Tests con `node:test`, CI con GitHub Actions, despliegue continuo en Render |

## Arquitectura

El cliente nunca toca la base de datos ni ejecuta lógica de negocio: solo habla con la API. El backend está separado en tres capas y cada una solo conoce a la siguiente.

```mermaid
flowchart LR
  subgraph Cliente["Cliente (navegador / PWA)"]
    P["presentacion/*.js<br/>una por página"] --> R["comunicacion/rest.js<br/>único que hace fetch"]
  end
  R -->|HTTP JSON| A
  subgraph Servidor["Servidor (Node.js + Express)"]
    A["api.js<br/>rutas y sesión"] --> L["logica.js<br/>reglas de negocio"]
    L --> D["datos/<br/>acceso a datos"]
    L --> S["servicios/<br/>correo · push · log"]
  end
  D --> M[("MongoDB Atlas")]
  S --> E["Brevo · Web Push"]
  A --> G["Google OAuth"]
```

Más detalle en [docs/arquitectura.md](docs/arquitectura.md).

## Calidad y seguridad

- **174 tests automáticos:** lógica de negocio, API real (códigos 401, 403 y 404), capa de datos, la regla de que cada recurso solo lo ve su dueño, y la parte de PWA.
- **Integración y despliegue continuos:** cada pull request pasa los tests en GitHub Actions y cada merge a `main` se despliega solo en Render.
- **Auditoría de seguridad propia según OWASP Top 10:2025:** 12 hallazgos (1 de gravedad alta, un pre-secuestro de cuenta en el login con OAuth), **todos corregidos**, cada uno con su test. Incluye límites de intentos, cabeceras de seguridad, sesiones regeneradas al entrar y tokens guardados como huella. Ver [docs/seguridad.md](docs/seguridad.md).
- **Proceso:** Scrum en dos sprints, GitHub Flow con ramas y pull requests, y las decisiones de diseño documentadas con su motivo en [docs/decisiones.md](docs/decisiones.md).

## Cómo lo he construido

Es un proyecto individual de la asignatura *Procesos de Ingeniería del Software* (Grado en Ingeniería Informática, UCLM), que he seguido mejorando después de entregarlo.

He desarrollado la app **con agentes de IA**. Mi trabajo ha estado en definir los requisitos, decidir la arquitectura y las tecnologías, revisar el código generado, definir los tests y hacer la auditoría de seguridad. Lo que he aprendido: la IA acelera mucho la implementación, pero el criterio para decidir y revisar sigue siendo cosa de quien desarrolla.

## Ejecutar en local

Requisitos: Node 22 o superior y una base de datos en MongoDB Atlas.

```bash
npm install
cp .env.example .env   # rellena al menos MONGODB_URI y SESSION_SECRET
npm run dev            # http://localhost:3000
npm test               # tests (usan bases de datos de prueba)
```

La API completa, las variables de entorno y el despliegue están en la [guía técnica](docs/guia-tecnica.md). El resto de la documentación del proceso (sprints, requisitos, cronología) está en [docs/](docs/index.md).

## Autor

**Samuel Bruno García Picazo** · [LinkedIn](https://www.linkedin.com/in/samuelbrunogarcia/) · [GitHub](https://github.com/Samuuell18)
