import { CategoryMeta, Difficulty, DifficultyConfig, WordEntry } from '../types/game';

export const CATEGORIES: CategoryMeta[] = [
  { id: 'todas', label: 'Todas', icon: '🎲' },
  { id: 'frutas', label: 'Frutas', icon: '🍓' },
  { id: 'animales', label: 'Animales', icon: '🦁' },
  { id: 'paises', label: 'Países', icon: '🌎' },
  { id: 'tecnologia', label: 'Tecnología', icon: '💻' },
  { id: 'ciencia', label: 'Ciencia', icon: '🔬' },
  { id: 'deportes', label: 'Deportes', icon: '⚽' },
];

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  facil: {
    id: 'facil',
    label: 'Fácil',
    maxErrors: 9,
    timeLimitSeconds: 90,
    pointsMultiplier: 1,
    hintsAvailable: 2,
  },
  normal: {
    id: 'normal',
    label: 'Normal',
    maxErrors: 7,
    timeLimitSeconds: 60,
    pointsMultiplier: 1.5,
    hintsAvailable: 2,
  },
  dificil: {
    id: 'dificil',
    label: 'Difícil',
    maxErrors: 5,
    timeLimitSeconds: 45,
    pointsMultiplier: 2,
    hintsAvailable: 1,
  },
};

export const WORDS: WordEntry[] = [
  // Frutas
  { word: 'MANZANA', hint: 'Fruta crujiente que puede ser roja, verde o amarilla.', category: 'frutas' },
  { word: 'NARANJA', hint: 'Cítrico muy popular para hacer jugo en el desayuno.', category: 'frutas' },
  { word: 'MANGO', hint: 'Fruta tropical dulce de pulpa amarilla y semilla grande.', category: 'frutas' },
  { word: 'PIÑA', hint: 'Fruta tropical con corona de hojas y cáscara rugosa.', category: 'frutas' },
  { word: 'SANDIA', hint: 'Grande, verde por fuera y roja con semillas por dentro.', category: 'frutas' },
  { word: 'CEREZA', hint: 'Pequeña fruta roja que suele venir en pares con tallo.', category: 'frutas' },
  { word: 'FRAMBUESA', hint: 'Fruto del bosque rosado formado por pequeñas bolitas.', category: 'frutas' },
  { word: 'ARANDANO', hint: 'Pequeña baya azul oscuro rica en antioxidantes.', category: 'frutas' },
  { word: 'PAPAYA', hint: 'Fruta tropical alargada de pulpa anaranjada y semillas negras.', category: 'frutas' },
  { word: 'GUAYABA', hint: 'Fruta aromática muy usada para bocadillos y jugos.', category: 'frutas' },
  { word: 'MARACUYA', hint: 'También conocida como fruta de la pasión.', category: 'frutas' },
  { word: 'MANDARINA', hint: 'Cítrico fácil de pelar y dividido en gajos dulces.', category: 'frutas' },
  { word: 'CHIRIMOYA', hint: 'Fruta verde por fuera y blanca cremosa por dentro.', category: 'frutas' },
  { word: 'ALBARICOQUE', hint: 'Fruta de hueso parecida al durazno pero más pequeña.', category: 'frutas' },
  { word: 'TAMARINDO', hint: 'Fruto de vaina marrón con sabor agridulce.', category: 'frutas' },

  // Animales
  { word: 'JAGUAR', hint: 'El felino más grande de América.', category: 'animales' },
  { word: 'DELFIN', hint: 'Mamífero marino muy inteligente que usa ecolocalización.', category: 'animales' },
  { word: 'PINGUINO', hint: 'Ave marina que no vuela pero nada con gran agilidad.', category: 'animales' },
  { word: 'CAMALEON', hint: 'Reptil famoso por cambiar de color y mover los ojos por separado.', category: 'animales' },
  { word: 'ELEFANTE', hint: 'El mamífero terrestre más grande, con trompa y colmillos.', category: 'animales' },
  { word: 'COLIBRI', hint: 'Ave diminuta capaz de volar hacia atrás.', category: 'animales' },
  { word: 'TORTUGA', hint: 'Reptil protegido por un caparazón resistente.', category: 'animales' },
  { word: 'MURCIELAGO', hint: 'Único mamífero capaz de realizar un vuelo sostenido.', category: 'animales' },
  { word: 'ORNITORRINCO', hint: 'Mamífero australiano con pico de pato que pone huevos.', category: 'animales' },
  { word: 'FLAMENCO', hint: 'Ave zancuda de color rosado que suele pararse en una pata.', category: 'animales' },
  { word: 'PANTERA', hint: 'Felino de pelaje oscuro y gran sigilo.', category: 'animales' },
  { word: 'ARAÑA', hint: 'Arácnido de ocho patas que teje telarañas.', category: 'animales' },

  // Países
  { word: 'COLOMBIA', hint: 'País sudamericano famoso por su café y sus dos océanos.', category: 'paises' },
  { word: 'JAPON', hint: 'Archipiélago asiático conocido como la tierra del sol naciente.', category: 'paises' },
  { word: 'ARGENTINA', hint: 'Tierra del tango, el mate y la Patagonia.', category: 'paises' },
  { word: 'ESPAÑA', hint: 'País ibérico donde se originó el idioma castellano.', category: 'paises' },
  { word: 'MEXICO', hint: 'País norteamericano cuna de las culturas maya y azteca.', category: 'paises' },
  { word: 'ITALIA', hint: 'Península europea con forma de bota.', category: 'paises' },
  { word: 'BRASIL', hint: 'El país más grande de Sudamérica y hogar del Amazonas.', category: 'paises' },
  { word: 'PORTUGAL', hint: 'País europeo famoso por el fado y Lisboa.', category: 'paises' },
  { word: 'NORUEGA', hint: 'País nórdico famoso por sus fiordos y auroras boreales.', category: 'paises' },
  { word: 'AUSTRALIA', hint: 'País-continente hogar de canguros y koalas.', category: 'paises' },
  { word: 'EGIPTO', hint: 'País del norte de África famoso por sus pirámides y el río Nilo.', category: 'paises' },
  { word: 'CANADA', hint: 'País norteamericano con una hoja de arce en su bandera.', category: 'paises' },

  // Tecnología
  { word: 'ALGORITMO', hint: 'Conjunto ordenado de pasos para resolver un problema.', category: 'tecnologia' },
  { word: 'SERVIDOR', hint: 'Equipo que provee datos o servicios a otros dispositivos en red.', category: 'tecnologia' },
  { word: 'TECLADO', hint: 'Periférico principal para escribir texto en una computadora.', category: 'tecnologia' },
  { word: 'COMPILADOR', hint: 'Programa que traduce código fuente a lenguaje máquina.', category: 'tecnologia' },
  { word: 'NAVEGADOR', hint: 'Aplicación usada para explorar sitios en internet.', category: 'tecnologia' },
  { word: 'INTERFAZ', hint: 'Punto de interacción entre el usuario y un sistema.', category: 'tecnologia' },
  { word: 'ENCRIPTACION', hint: 'Proceso de codificar información para protegerla.', category: 'tecnologia' },
  { word: 'PROCESADOR', hint: 'El cerebro encargado de ejecutar instrucciones en un computador.', category: 'tecnologia' },
  { word: 'CONTENEDOR', hint: 'Unidad ligera que empaqueta una aplicación con sus dependencias.', category: 'tecnologia' },
  { word: 'PROTOCOLO', hint: 'Conjunto de reglas que permiten la comunicación entre sistemas.', category: 'tecnologia' },
  { word: 'ROBOTICA', hint: 'Rama de la ingeniería dedicada al diseño de robots.', category: 'tecnologia' },
  { word: 'PANTALLA', hint: 'Superficie donde se muestran imágenes y texto de un dispositivo.', category: 'tecnologia' },

  // Ciencia
  { word: 'GRAVEDAD', hint: 'Fuerza que atrae los cuerpos hacia el centro de la Tierra.', category: 'ciencia' },
  { word: 'MOLECULA', hint: 'Agrupación definida y ordenada de átomos.', category: 'ciencia' },
  { word: 'GALAXIA', hint: 'Enorme conjunto de estrellas, polvo y gas unido por gravedad.', category: 'ciencia' },
  { word: 'FOTOSINTESIS', hint: 'Proceso por el cual las plantas convierten luz solar en energía.', category: 'ciencia' },
  { word: 'ELECTRON', hint: 'Partícula subatómica con carga eléctrica negativa.', category: 'ciencia' },
  { word: 'VOLCAN', hint: 'Abertura en la corteza terrestre por donde emerge magma.', category: 'ciencia' },
  { word: 'NEURONA', hint: 'Célula principal del sistema nervioso encargada de transmitir impulsos.', category: 'ciencia' },
  { word: 'TELESCOPIO', hint: 'Instrumento óptico para observar objetos lejanos en el espacio.', category: 'ciencia' },
  { word: 'OXIGENO', hint: 'Elemento químico esencial para la respiración.', category: 'ciencia' },
  { word: 'ECOSISTEMA', hint: 'Comunidad de seres vivos interactuando con su entorno físico.', category: 'ciencia' },

  // Deportes
  { word: 'FUTBOL', hint: 'El deporte más popular del mundo, jugado con once jugadores por equipo.', category: 'deportes' },
  { word: 'NATACION', hint: 'Deporte acuático que incluye estilos como crol y mariposa.', category: 'deportes' },
  { word: 'CICLISMO', hint: 'Deporte de resistencia sobre dos ruedas.', category: 'deportes' },
  { word: 'BALONCESTO', hint: 'Se juega encestando el balón en un aro a tres metros de altura.', category: 'deportes' },
  { word: 'ATLETISMO', hint: 'Conjunto de disciplinas que incluye carreras, saltos y lanzamientos.', category: 'deportes' },
  { word: 'VOLEIBOL', hint: 'Dos equipos separados por una red golpean el balón con las manos.', category: 'deportes' },
  { word: 'ESGRIMA', hint: 'Deporte de combate con florete, espada o sable.', category: 'deportes' },
  { word: 'TENIS', hint: 'Deporte de raqueta jugado en cancha de césped, arcilla o cemento.', category: 'deportes' },
  { word: 'AJEDREZ', hint: 'Deporte mental de estrategia sobre un tablero de 64 casillas.', category: 'deportes' },
  { word: 'MARATON', hint: 'Carrera de larga distancia de 42 kilómetros.', category: 'deportes' },
];
