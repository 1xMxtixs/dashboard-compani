# 📊 Dashboard Compani — Arquitectura y Plantilla de Buenas Prácticas

> **¡Bienvenido a Dashboard Compani!** Este proyecto no solo es una aplicación empresarial avanzada de administración de compañías y tareas, sino que también ha sido diseñado para servir como la **plantilla de buenas prácticas y guía de referencia definitiva** de arquitectura para todo nuestro equipo de desarrollo.
> 
> Aquí establecemos las bases de cómo estructuramos, escribimos y mantenemos el código en proyectos basados en el ecosistema moderno de **React 19**, **Next.js 16 (App Router)**, **TypeScript** y **Tailwind CSS v4**.

---

## 🎯 1. Propósito y Valor del Proyecto

**Dashboard Compani** es una plataforma centralizada de gestión de relaciones comerciales (CRM) y organización interna. Permite a las empresas estructurar su información clave y optimizar la productividad de sus equipos mediante:

*   **📊 Métricas en Tiempo Real:** Visualización ágil del rendimiento del negocio y de los objetivos alcanzados a través de gráficos interactivos de alta fidelidad.
*   **🏢 Gestión de Compañías:** Un completo listado e historial estructurado con filtros avanzados, búsqueda rápida y ordenamiento dinámico de datos de clientes y socios comerciales.
*   **📅 Calendario Interactivo:** Planificación, calendarización e interacción dinámica en tiempo real con las tareas asignadas a cada proyecto.
*   **🔐 Seguridad de Nivel Enterprise:** Autenticación fluida, roles y control de acceso robusto sin comprometer la experiencia del usuario final.

---

## 🏗️ 2. Arquitectura y Estructura del Proyecto

La arquitectura de este proyecto sigue la filosofía de **Colocación y Modularidad** de Next.js App Router. El objetivo es mantener una alta cohesión (lo que cambia junto debe vivir junto) y un bajo acoplamiento (independencia entre módulos).

### 🌳 Árbol de Directorios Visual

A continuación se muestra el mapa detallado del proyecto. Utilízalo como referencia obligatoria al iniciar nuevos desarrollos:

```text
dashboard-compani/
├── 📁 .next/                 # Caché y compilación optimizada de Next.js
├── 📁 app/                   # Capa de RUTAS, LAYOUTS y CONTROLLER (App Router)
│   ├── 📁 (auth)/            # Grupo de rutas lógicas: Autenticación (Clerk)
│   │   ├── 📁 sign-in/       # Ruta /sign-in
│   │   └── 📁 sign-up/       # Ruta /sign-up
│   ├── 📁 (routes)/          # Grupo de rutas lógicas: Aplicación Principal (Dashboard)
│   │   ├── 📁 companies/     # Ruta /companies (Páginas, formularios y vistas)
│   │   ├── 📁 components/    # Componentes exclusivos de las rutas internas
│   │   ├── 📁 tasks/         # Ruta /tasks (Gestión de calendario y tareas)
│   │   ├── 📄 layout.tsx     # Layout del dashboard (Sidebar + Navbar + Contenido)
│   │   └── 📄 page.tsx       # Página de inicio del Dashboard (Métricas y gráficos)
│   ├── 📁 api/               # Capa de Endpoints de API REST nativos
│   ├── 📄 favicon.ico        # Icono de la pestaña del navegador
│   ├── 📄 globals.css        # Estilos globales y tokens de Tailwind CSS v4
│   └── 📄 layout.tsx         # Layout raíz de toda la aplicación (Providers)
├── 📁 components/            # Capa de COMPONENTES GLOBALES Y COMPARTIDOS
│   ├── 📁 ui/                # Componentes atómicos/base de Shadcn UI (sin lógica de negocio)
│   ├── 📁 CustomIcon/        # Componente global para renderizar iconos personalizados
│   ├── 📁 CustomTooltip/     # Componente global para tooltips con estilos consistentes
│   ├── 📁 Logo/              # Logotipo de la marca corporativa
│   ├── 📁 Navbar/            # Barra de navegación superior
│   ├── 📁 Sidebar/           # Barra lateral de navegación principal
│   ├── 📁 SidebarItem/       # Elemento unitario de la barra lateral
│   ├── 📁 SidebarRoutes/     # Enrutamiento dinámico para los enlaces de la barra lateral
│   ├── 📁 ToggleTheme/       # Botón selector de tema (Oscuro / Claro)
│   └── 📄 theme-provider.tsx # Proveedor de temas de Next-Themes (Light/Dark/System)
├── 📁 hooks/                 # Capa de GESTIÓN DE ESTADO y CUSTOM HOOKS
│   └── 📄 .gitkeep           # Carpeta lista para tus custom hooks de negocio
├── 📁 lib/                   # Capa de INFRAESTRUCTURA e Integraciones Estables
│   ├── 📄 db.ts              # Inicialización y singleton del cliente de Prisma ORM
│   ├── 📄 formatDate.ts     # Utilidad de formato de fechas localizado
│   ├── 📄 formatPrice.ts    # Utilidad de formato de moneda localizado
│   └── 📄 utils.ts           # Helper utilitario global (cn - Tailwind Merge + Clsx)
├── 📁 prisma/                # Capa de MODELADO DE BASE DE DATOS
│   ├── 📄 schema.prisma      # Esquema declarativo de base de datos relacional
│   └── 📁 migrations/        # Historial de migraciones automáticas generadas por Prisma
├── 📁 public/                # Recursos estáticos servidos de forma directa
├── 📁 utils/                 # Capa de CONFIGURACIONES e Integraciones de Terceros
│   └── 📄 uploadthing.ts     # Configuración del cliente/servidor de UploadThing
├── 📄 .env                   # Variables de entorno locales (NO subir a Git)
├── 📄 .env.example           # Plantilla limpia de variables de entorno recomendada
├── 📄 components.json        # Configuración de Shadcn UI para el proyecto
├── 📄 eslint.config.mjs      # Reglas estrictas de análisis de código estático (Linter)
├── 📄 next.config.mjs        # Configuración avanzada de comportamiento de Next.js
├── 📄 package.json           # Dependencias, scripts y metadatos del proyecto
├── 📄 postcss.config.mjs     # Configuración del preprocesador de CSS
├── 📄 tsconfig.json          # Reglas estrictas de compilación de TypeScript
└── 📄 README.md              # Esta guía definitiva de referencia técnica
```

---

### 📂 Explicación Detallada de Carpetas y Filosofía

Como Arquitectos de Información, estructuramos el código con un propósito específico para cada nivel:

1.  **`app/` (La Capa de Presentación y Rutas):**
    *   Utilizamos **Grupos de Rutas** usando paréntesis (ej. `(routes)` o `(auth)`). Esto permite agrupar rutas relacionadas lógicamente sin alterar la URL del navegador.
    *   Cada ruta se define por una carpeta y un archivo `page.tsx` dentro. Los subcomponentes que se usen en esa ruta y **solo** en esa ruta deben colocarse preferiblemente en una subcarpeta `components` dentro de la propia ruta, manteniendo el contexto local limpio.
2.  **`components/` (La Capa de Interfaz y UI Atómica):**
    *   **`components/ui/`**: Reservado exclusivamente para componentes puros, mudos y altamente reutilizables (ej. botones, inputs, diálogos, selectores) instalados vía `Shadcn UI`. Estos componentes **nunca** deben contener lógica de negocio, llamadas a APIs ni estados globales. Reciben datos solo por `props`.
    *   **`components/` (Raíz)**: Componentes globales que contienen lógica de negocio o de aplicación general y se comparten a lo largo de varias vistas (ej. `Sidebar`, `Navbar`, `theme-provider`).
3.  **`hooks/` (La Capa de Lógica Reutilizable):**
    *   Cualquier lógica de estado compleja, llamadas recurrentes a APIs con `swr` o `react-query`, o integraciones con APIs del navegador deben ser extraídas a Custom Hooks aquí. Así, los componentes de React se mantienen declarativos y limpios de efectos secundarios.
4.  **`lib/` (La Capa de Infraestructura y SDKs):**
    *   Configuraciones estables del núcleo de la aplicación, como la instancia de la base de datos (`PrismaClient`), wrappers de APIs externas y utilidades matemáticas o de formato puras.
5.  **`utils/` (La Capa de Utilidades de Configuración):**
    *   Aquí residen archivos de configuración rápida e integraciones directas que no califican como infraestructura de negocio principal pero configuran clientes específicos (ej. `uploadthing.ts` para carga de archivos).

---

### 💡 Reglas de Oro para Futuros Proyectos

Para evitar el caos y la degradación arquitectónica a medida que el proyecto crece, todo el equipo debe cumplir estrictamente con las siguientes directrices:

> [!IMPORTANT]
> **REGLA 1: ¿Dónde colocar un nuevo componente?**
> Sigue este árbol de decisiones antes de crear un archivo `.tsx`:
> 1. ¿Es un componente de UI genérico y reusable en cualquier proyecto (ej. un nuevo estilo de botón)? Va a `components/ui/` mediante Shadcn.
> 2. ¿Es un componente de UI de negocio compartido por más de una ruta (ej. un selector de compañías)? Va a `components/` globales.
> 3. ¿El componente solo se usa en una página o flujo de rutas específico (ej. la tarjeta de detalles de una tarea)? Crea una carpeta `components/` **dentro** de la carpeta de esa ruta (ej. `app/(routes)/tasks/components/`) y colócalo allí.

> [!TIP]
> **REGLA 2: Nomenclatura Estricta**
> *   **Carpetas de Rutas y APIs:** Siempre en minúsculas y usando `kebab-case` (ej: `/companies`, `/tasks-manager`).
> *   **Carpetas de Componentes:** En `PascalCase` cuando correspondan a un componente específico (ej. `/components/CustomTooltip`).
> *   **Archivos de Componentes y Custom Hooks:** Componentes en `PascalCase` (ej: `Button.tsx`, `CustomIcon.tsx`) y hooks en `camelCase` con prefijo *use* (ej: `useCompany.ts`).
> *   **Archivos de Utilidades o Métodos:** En `camelCase` (ej: `formatPrice.ts`).

> [!WARNING]
> **REGLA 3: Gestión de Assets e Imágenes**
> *   Todos los archivos estáticos (imágenes de marca, logos vectorizados, etc.) deben vivir en `public/assets/` organizados por carpetas.
> *   **Nunca** hagas imports directos de imágenes pesadas al bundle de JS si pueden ser servidas de forma estática. Usa siempre el componente `<Image />` de Next.js para optimización automática de resolución y WebP.

> [!NOTE]
> **REGLA 4: Imports Absolutos y Limpios**
> Está estrictamente prohibido usar rutas relativas profundas (ej: `../../../../components/ui/button`).
> Utiliza siempre el alias de ruta absoluto `@/` configurado en `tsconfig.json`:
> ```tsx
> // ❌ MALA PRÁCTICA (Ruta relativa compleja)
> import { Button } from "../../../components/ui/button";
> 
> //  BUENA PRÁCTICA (Import absoluto consistente)
> import { Button } from "@/components/ui/button";
> ```

---

## 🛠️ 3. Tecnologías Utilizadas

Hemos seleccionado un ecosistema moderno, altamente optimizado, seguro y escalable de tipo estricto:

| Tecnología | Versión | Propósito & Justificación Arquitectónica |
| :--- | :--- | :--- |
| **Next.js** | `16.1.7` | Framework React con soporte de SSR y App Router. Elegido por su excelente SEO, rendimiento nativo y el uso de **Turbopack** en desarrollo para recargas instantáneas. |
| **React** | `19.2.4` | Librería base para la UI. Permite usar las últimas características como Server Actions, hooks nativos optimizados y mejoras sustanciales en renderizado. |
| **Tailwind CSS** | `4.2.1` | Estilización utilitaria de última generación. Tailwind CSS v4 incluye un compilador nativo ultra rápido en Rust, soporte mejorado para variables CSS nativas y menor huella de bundle. |
| **TypeScript** | `5.9.3` | Tipado estático robusto. Garantiza la consistencia de los datos, previene errores en tiempo de compilación y ofrece una experiencia de autocompletado premium para el equipo. |
| **Prisma ORM** | `7.8.0` | ORM de tipo seguro para bases de datos relacionales. Autogenera tipos de TypeScript basados en el esquema, facilitando consultas ultra rápidas y seguras a PostgreSQL. |
| **Clerk Auth** | `7.0.6` | Autenticación y gestión de usuarios en la nube. Permite un inicio de sesión seguro, SSO, verificación y protección de rutas en milisegundos con cero fricciones. |
| **TanStack Table** | `8.21.3` | Gestión de tablas y datos masivos sin cabeza (headless). Proporciona control total sobre paginación, filtros y ordenamiento en UI personalizadas. |
| **Recharts** | `3.8.1` | Librería de gráficos responsivos nativa para React. Permite renderizar gráficos de área, barras y pastel elegantes de manera reactiva al estado del dashboard. |
| **FullCalendar** | `6.1.20` | Calendario interactivo integral. Ideal para coordinar tareas, deadlines y agendas con soporte táctil y drag & drop. |
| **UploadThing** | `7.7.4` | Carga e infraestructura de archivos para Next.js sin configurar almacenamiento en la nube complejo. Seguro, rápido y tipado de extremo a extremo. |

---

## ⚙️ 4. Requisitos Previos e Instalación

### 📋 Requisitos de Entorno
Asegúrate de contar con las siguientes herramientas instaladas antes de comenzar:
*   **Node.js:** Versión `>= 20.x` (Se recomienda usar `LTS`).
*   **Gestor de paquetes:** Recomendamos usar **`npm`** (incluido por defecto en Node) para consistencia con el archivo de bloqueo `package-lock.json`.
*   **Base de datos:** Una instancia activa de **PostgreSQL** (puedes utilizar servicios en la nube rápidos como *Neon.tech*, *Supabase* o un contenedor de Docker local).

### 🚀 Pasos de Instalación

Sigue estos pasos ordenados de manera estricta para configurar tu entorno local:

1.  **Clonar el Repositorio:**
    ```bash
    git clone https://github.com/tu-usuario/dashboard-compani.git
    cd dashboard-compani
    ```

2.  **Instalar dependencias de forma segura:**
    Instalamos de acuerdo al árbol de dependencias bloqueado en el repositorio para evitar variaciones de versiones:
    ```bash
    npm install
    ```

3.  **Configurar Variables de Entorno:**
    Crea tu archivo de entorno local a partir de la plantilla provista (consulta la sección 5 para más detalles):
    ```bash
    cp .env.example .env
    ```
    *Abre el archivo `.env` en tu editor de código y rellena los valores reales de tus proveedores de base de datos (PostgreSQL), Clerk y UploadThing.*

4.  **Generar Cliente de Prisma y Sincronizar Base de Datos:**
    Genera el cliente tipado de Prisma y sincroniza el esquema declarativo con tu base de datos de destino:
    ```bash
    npx prisma generate
    npx prisma db push
    ```
    > [!NOTE]
    > `prisma db push` es ideal para entornos de desarrollo ya que sincroniza directamente el esquema sin necesidad de generar archivos de migración iniciales pesados.

5.  **Iniciar Servidor de Desarrollo:**
    Inicia el servidor local usando **Turbopack** para la experiencia de carga de archivos e interfaz más veloz:
    ```bash
    npm run dev
    ```

6.  **Verificar en Navegador:**
    Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación funcionando.

---

## 🔑 5. Variables de Entorno

El proyecto requiere la presencia de ciertas llaves y credenciales externas para funcionar. Estas variables se deben definir en el archivo `.env` de tu entorno local:

| Variable | ¿Es Pública? | Descripción | Ejemplo Mock / Guía |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | **Sí** | Identificador público de tu aplicación de autenticación en Clerk. | `pk_test_Y2xlcmsuYWNjb3VudHMuZGV2JA` |
| `CLERK_SECRET_KEY` | No (Privada) | Clave de seguridad del lado del servidor de Clerk. **Nunca la expongas en el cliente.** | `sk_test_TPiAOuNH3pgUjxnyGDBMyox...` |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | **Sí** | Ruta predeterminada de la aplicación para el inicio de sesión. | `/sign-in` |
| `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL` | **Sí** | Ruta a la que se redirige al usuario tras un login exitoso. | `/` |
| `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL` | **Sí** | Ruta a la que se redirige al usuario tras un registro exitoso. | `/sing-up` |
| `UPLOADTHING_TOKEN` | No (Privada) | Token de acceso de seguridad de UploadThing para gestionar las subidas de archivos en la nube. | `eyJhcGlLZXkiOiJza19saXZlX...` |
| `DATABASE_URL` | No (Privada) | Cadena de conexión JDBC/PostgreSQL para Prisma. | `postgresql://neondb_owner:contraseña@ep-cold-sound.aws.neon.tech/neondb?sslmode=require` |

---

## 📜 6. Scripts Disponibles

El archivo `package.json` expone los siguientes comandos útiles organizados para todo el flujo de ciclo de vida del software:

| Comando | Propósito | Cuándo Utilizarlo |
| :--- | :--- | :--- |
| `npm run dev` | Lanza Next.js en modo desarrollo local usando **Turbopack**. | Durante la codificación diaria. Ofrece Hot Module Replacement (HMR) instantáneo. |
| `npm run build` | Compila y optimiza la aplicación para producción. Valida TypeScript y genera el bundle estático/dinámico. | Antes de realizar despliegues en producción o entornos de staging para verificar que no haya errores de compilación. |
| `npm run start` | Arranca el servidor de Next.js compilado en modo producción. | En servidores de producción reales tras haber ejecutado exitosamente `npm run build`. |
| `npm run lint` | Ejecuta de manera estricta las reglas estáticas de **ESLint** configuradas. | Antes de realizar un commit o abrir un Pull Request para asegurar la consistencia del código. |
| `npm run format` | Ejecuta **Prettier** para auto-formatear y ordenar la sintaxis de todos los archivos `.ts` y `.tsx` en el proyecto. | Al finalizar ediciones de archivos para mantener el estilo consistente en todo el repositorio. |
| `npm run typecheck` | Ejecuta el compilador de TypeScript en modo validación (`noEmit`). | Para asegurarse de que no existen fallas de contratos de tipos sin necesidad de compilar todo el proyecto. |

---

## 🎨 7. Estilo de Código y Buenas Prácticas

Mantenemos un listón alto de calidad de software. Al programar en este repositorio, la adopción de las siguientes herramientas y convenciones es obligatoria:

### ⚙️ Linters y Formateadores
El proyecto incluye flujos automáticos de estilización:
*   **Prettier:** Configurado en [.prettierrc](file:///c:/Users/msantos/Documents/dashboard-compani/.prettierrc). Formatea automáticamente el uso de comillas, tabulación (2 espacios) y saltos de línea.
*   **Prettier Tailwind CSS Plugin:** Se encarga de ordenar automáticamente las clases de Tailwind de acuerdo al orden de especificación recomendado de Tailwind CSS, lo cual facilita enormemente la lectura de clases en cascada.
*   **ESLint:** Configurado en [eslint.config.mjs](file:///c:/Users/msantos/Documents/dashboard-compani/eslint.config.mjs). Reporta malas prácticas, imports no usados, problemas de scopes de variables o accesibilidad (a11y).

### 📝 Guía de Convención de Commits (Conventional Commits)
Al crear commits en tu rama de trabajo, describe tus cambios utilizando la convención estructurada:
*   `feat: ...` -> Cuando añadas una nueva funcionalidad (ej. `feat: add company detail drawer`).
*   `fix: ...` -> Para corregir errores y bugs detectados (ej. `fix: calendar timezone offset`).
*   `docs: ...` -> Modificaciones exclusivas en documentación (ej. `docs: update deployment guidelines`).
*   `style: ...` -> Cambios estéticos de código que no afectan la lógica (formato, comillas, etc.).
*   `refactor: ...` -> Cambios en el código que no corrigen bugs ni añaden funciones pero optimizan el diseño del código.

---

> ### 🚀 *¡Manos a la obra! Mantenemos esta arquitectura limpia, ordenada y escalable trabajando en equipo con excelencia técnica.*
