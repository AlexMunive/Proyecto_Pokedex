# Pokédex móvil

Aplicación móvil para Android y iOS desarrollada con React Native, Expo y TypeScript. Permite explorar Pokémon, consultar sus detalles y crear un carnet de entrenador mediante un formulario de varios pasos.

## Funcionalidades

- Listado paginado de Pokémon, búsqueda por nombre y filtro por tipo.
- Detalle de cada Pokémon con imagen, tipos, habilidades, estadísticas y movimientos paginados.
- Formulario de entrenador con datos personales, preferencias y revisión antes de guardar.
- Selectores dependientes de departamento, provincia y distrito del Perú.
- Selección del tipo favorito a partir de los datos de PokéAPI.
- Perfil editable y cambio entre tema claro y oscuro.
- Indicadores de carga, mensajes de error y acciones para reintentar solicitudes.

## Tecnologías

| Tecnología                          | Uso                                         |
| ----------------------------------- | ------------------------------------------- |
| React Native y Expo                 | Interfaz y ejecución móvil                  |
| TypeScript                          | Tipado de componentes, navegación y datos   |
| React Navigation                    | Navegación con stack y pestañas             |
| TanStack React Query y Axios        | Solicitudes, caché y estados de PokéAPI     |
| React Hook Form y Zod               | Formularios y validación                    |
| Zustand                             | Estado compartido del entrenador y del tema |
| Jest y React Native Testing Library | Pruebas y cobertura                         |

Tamagui es opcional en los requisitos y no se utiliza en este proyecto.

## Requisitos

- Node.js compatible con Expo y React Native: rama 22 desde la versión 22.13, o rama 24 desde la versión 24.3.
- [pnpm](https://pnpm.io/installation). El proyecto incluye `pnpm-lock.yaml`.
- Conexión a internet para consultar [PokéAPI](https://pokeapi.co/).
- Para ejecutar la aplicación: un teléfono con una versión de Expo Go compatible con el SDK del proyecto, un emulador Android o un simulador iOS.
- Para compilaciones nativas: Android Studio y Android SDK para Android; macOS, Xcode y CocoaPods para iOS.

## Instalación y ejecución

1. Clona el repositorio y entra en la carpeta:

   ```bash
   git clone https://github.com/AlexMunive/entregable5_oficial.git
   cd entregable5_oficial
   ```

2. Instala las dependencias:

   ```bash
   pnpm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   pnpm start
   ```

   También puedes usar `npx expo start`. Abre la app desde Expo Go, si es compatible, o desde un emulador o simulador. El dispositivo y el servidor de desarrollo deben poder comunicarse por la red.

### Ejecutar proyectos nativos

Con el entorno nativo configurado, usa:

```bash
pnpm android
```

En macOS, para iOS:

```bash
pnpm ios
```

Estos comandos compilan y ejecutan la app mediante Expo. Las carpetas `android/` e `ios/` forman parte del repositorio.

## Navegación

La navegación utiliza un **stack principal** con la pantalla de bienvenida, el contenedor de pestañas y el detalle del Pokémon. Dentro del stack, las pestañas dan acceso a la Pokédex y al perfil de entrenador. Al abrir un Pokémon se envía su nombre como parámetro a la pantalla de detalle.

```text
Stack principal
├── Home
├── MainTabs
│   ├── Pokedex
│   └── Trainer
└── PokemonDetails (name)
```

## API y manejo de datos

La aplicación consume `https://pokeapi.co/api/v2` mediante servicios de Axios y hooks personalizados. Se consultan el listado, los tipos, los Pokémon de un tipo y el detalle por nombre.

React Query centraliza las solicitudes y su caché. La configuración actual mantiene los datos frescos durante 1 minuto, conserva las consultas sin uso durante 5 minutos y reintenta las solicitudes fallidas hasta 2 veces. Las pantallas manejan estados de carga y error; algunas ofrecen reintento.

Los datos de ubicación se leen del archivo local [`peruUbigeo.json`](src/features/trainer/data/peruUbigeo.json). La fuente indicada en el archivo es [ubigeos-peru-data](https://github.com/RitchieRD/ubigeos-peru-data), con licencia CC0-1.0.

## Formularios y estado

- **Bienvenida:** React Hook Form y Zod validan que el nombre no esté vacío y tenga como máximo 30 caracteres.
- **Carnet de entrenador:** React Hook Form y Zod validan los campos antes de avanzar entre pasos y antes de guardar. La edad debe ser un número entero entre 18 y 99 años.
- **Ubicación:** se valida la relación entre departamento, provincia y distrito. Al cambiar una selección superior, se limpian las selecciones dependientes.
- **Zustand:** comparte el nombre y perfil del entrenador y el estado del tema. El perfil se muestra al guardar y puede volver a editarse.

El estado de Zustand se mantiene en memoria: no está configurada la persistencia del perfil o del tema al cerrar la aplicación.

## Arquitectura y diseño móvil

- Se utilizan componentes nativos como `View`, `Text`, `Pressable`, `TextInput`, `ScrollView` y `FlatList`.
- Los estilos se definen con `StyleSheet`, Flexbox y tokens compartidos, sin CSS tradicional.
- Se separan pantallas, componentes reutilizables, esquemas, tipos, servicios, hooks y almacenes.
- Se emplean áreas seguras, adaptación al teclado y distribución según el ancho disponible. La orientación configurada es vertical.

```text
src/
├── config/                 # Configuración de React Query
├── features/
│   ├── home/               # Bienvenida y validación del nombre
│   ├── pokemon/            # Componentes, pantallas, hooks y servicios
│   └── trainer/            # Formulario, ubicación y perfil
├── navigation/             # Stack, pestañas y tipos de navegación
└── shared/                 # Componentes, tema, estilos y estado compartido
```

## Pruebas y calidad

Las pruebas se encuentran junto a los archivos que verifican y cubren, entre otros casos, validaciones, navegación por formularios, selección de ubicación, consultas y estados de la interfaz.

```bash
# Ejecutar las pruebas
pnpm test

# Ejecutar las pruebas y mostrar la cobertura
pnpm test --coverage

# Comprobar los tipos
pnpm typecheck
```

También se puede ejecutar una prueba específica:

```bash
pnpm test HomeScreen.test.js
```

Jest exige una cobertura global mínima del 81 % para sentencias, ramas, funciones y líneas. El reporte HTML se genera en `coverage/lcov-report/index.html`.

## Capturas de pantalla

### Tablet Android

#### Modo claro

|                             Bienvenida                             |                              Pokédex                              |                              Detalle del Pokémon                              |
| :----------------------------------------------------------------: | :---------------------------------------------------------------: | :---------------------------------------------------------------------------: |
| <img src="./src/shared/assets/image.png" alt="Bienvenida en modo claro" width="220"> | <img src="./src/shared/assets/image-1.png" alt="Pokédex en modo claro" width="220"> | <img src="./src/shared/assets/image-2.png" alt="Detalle del Pokémon en modo claro" width="220"> |

|                                     Datos personales                                     |                                    Preferencias                                     |                                   Revisión                                    |
| :--------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------: | :---------------------------------------------------------------------------: |
| <img src="./src/shared/assets/image-3.png" alt="Formulario de datos personales en modo claro" width="220"> | <img src="./src/shared/assets/image-4.png" alt="Selección de preferencias en modo claro" width="220"> | <img src="./src/shared/assets/image-5.png" alt="Revisión del carnet en modo claro" width="220"> |

|                              Perfil de entrenador                              |
| :----------------------------------------------------------------------------: |
| <img src="./src/shared/assets/image-6.png" alt="Perfil de entrenador en modo claro" width="220"> |

#### Modo oscuro

|                              Pokédex                               |                              Detalle del Pokémon                               |                              Perfil de entrenador                               |
| :----------------------------------------------------------------: | :----------------------------------------------------------------------------: | :-----------------------------------------------------------------------------: |
| <img src="./src/shared/assets/image-7.png" alt="Pokédex en modo oscuro" width="220"> | <img src="./src/shared/assets/image-8.png" alt="Detalle del Pokémon en modo oscuro" width="220"> | <img src="./src/shared/assets/image-9.png" alt="Perfil de entrenador en modo oscuro" width="220"> |

### iOS

#### Modo claro

| Bienvenida | Pokédex | Detalle del Pokémon |
| :---: | :---: | :---: |
| <img src="./src/shared/assets/image-10.png" alt="Bienvenida en iOS con modo claro" width="220"> | <img src="./src/shared/assets/image-11.png" alt="Pokédex en iOS con modo claro" width="220"> | <img src="./src/shared/assets/image-12.png" alt="Detalle del Pokémon en iOS con modo claro" width="220"> |

| Movimientos | Datos personales | Departamento y provincia |
| :---: | :---: | :---: |
| <img src="./src/shared/assets/image-13.png" alt="Movimientos del Pokémon en iOS con modo claro" width="220"> | <img src="./src/shared/assets/image-14.png" alt="Formulario de datos personales en iOS con modo claro" width="220"> | <img src="./src/shared/assets/image-15.png" alt="Selección de departamento y provincia en iOS" width="220"> |

| Distrito y tipo favorito | Revisión | Perfil de entrenador |
| :---: | :---: | :---: |
| <img src="./src/shared/assets/image-16.png" alt="Selección de distrito y tipo favorito en iOS" width="220"> | <img src="./src/shared/assets/image-17.png" alt="Revisión del carnet en iOS con modo claro" width="220"> | <img src="./src/shared/assets/image-18.png" alt="Perfil de entrenador en iOS con modo claro" width="220"> |

#### Modo oscuro

| Pokédex | Detalle del Pokémon | Perfil de entrenador |
| :---: | :---: | :---: |
| <img src="./src/shared/assets/image-19.png" alt="Pokédex en iOS con modo oscuro" width="220"> | <img src="./src/shared/assets/image-20.png" alt="Detalle del Pokémon en iOS con modo oscuro" width="220"> | <img src="./src/shared/assets/image-21.png" alt="Perfil de entrenador en iOS con modo oscuro" width="220"> |
