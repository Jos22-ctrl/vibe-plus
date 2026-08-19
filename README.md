# VIBE+ - Plataforma Social

Red social completa inspirada en Facebook/Twitter con web, móvil y backend.

## Inicio Rápido

### 1. Crear proyecto en Supabase
1. Ve a https://supabase.com y crea una cuenta
2. Crea un nuevo proyecto
3. Ve a Settings > API y copia la URL y la anon key

### 2. Configurar base de datos
1. Ve al SQL Editor en Supabase
2. Ejecuta el contenido de `supabase/schema.sql`

### 3. Instalar dependencias
```bash
npm install -g pnpm
cd social-platform
pnpm install
```

### 4. Configurar variables de entorno
Crea archivos `.env` en `apps/web/` y `apps/mobile/`:
```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
```

### 5. Iniciar la app web
```bash
pnpm dev:web
```
La web estará en: http://localhost:3000

### 6. Iniciar la app móvil
```bash
cd apps/mobile
pnpm install
pnpm start
```

## Estructura del Proyecto

```
social-platform/
├── apps/
│   ├── web/              # React + Vite + Tailwind
│   └── mobile/           # React Native + Expo
├── packages/
│   ├── shared/           # Tipos y validaciones compartidas
│   └── supabase-client/  # Wrapper de Supabase
├── supabase/
│   └── schema.sql        # Schema de la base de datos
└── README.md
```

## Funcionalidades

- **Feed**: Publicaciones con scroll infinito
- **Stories**: Photos/videos temporales (24h)
- **Chat**: Mensajería en tiempo real
- **Perfil**: Gestión de perfil y estadísticas
- **Búsqueda**: Buscar usuarios y publicaciones
- **Configuración**: Tema, privacidad, notificaciones
- **Seguir/Dejar de seguir**: Sistema de followers
- **Likes y Comentarios**: Interacción con publicaciones
- **Bookmarks**: Guardar publicaciones
- **Reports**: Reportar contenido

## Stack Tecnológico

- **Frontend Web**: React 18, Vite, Tailwind CSS, Zustand
- **Móvil**: React Native, Expo, React Navigation
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Realtime)
- **Estado**: Zustand (mismo API web y móvil)
- **Validación**: Zod
- **Navegación**: React Router (web), React Navigation (móvil)

## Supabase Features

- **Auth**: Autenticación con email/password
- **Database**: PostgreSQL con Row Level Security
- **Storage**: Almacenamiento de archivos (avatars, posts, stories)
- **Realtime**: Mensajes y notificaciones en tiempo real
- **Edge Functions**: Lógica personalizada

## License

MIT
