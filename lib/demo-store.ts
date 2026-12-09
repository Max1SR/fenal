import { query } from "@/lib/db";

export interface DemoSala {
  id_sala: number;
  nombre: string;
}

export interface DemoTipo {
  id_tipo: number;
  nombre: string;
}

export interface DemoCiclo {
  id_ciclo: number;
  nombre: string;
}

export interface DemoClasificacion {
  id_clasificacion: number;
  rango: string;
}

export interface DemoPersona {
  id_persona: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string | null;
}

export interface DemoExpositor {
  id_expositor: number;
  nombre: string;
  tipo_expositor: string;
  numStand: string | null;
}

export interface DemoTalentoLink {
  id_persona: number;
  rol: string;
}

export interface DemoEventoRecord {
  id_evento: number;
  titulo: string;
  descripcion: string | null;
  fecha_hora_inicio: string;
  fecha_hora_fin: string | null;
  id_sala: number | null;
  id_tipo: number | null;
  id_clasificacion: number | null;
  id_ciclo: number | null;
  id_expositor: number | null;
  talentos: DemoTalentoLink[];
}

interface DemoStore {
  salas: DemoSala[];
  tipos: DemoTipo[];
  ciclos: DemoCiclo[];
  clasificaciones: DemoClasificacion[];
  personas: DemoPersona[];
  expositores: DemoExpositor[];
  eventos: DemoEventoRecord[];
}

function futureDateISO(daysFromNow: number, time: string): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}T${time}:00`;
}

function createInitialStore(): DemoStore {
  return {
    salas: [
      { id_sala: 1, nombre: "Auditorio Jorge Ibargüengoitia" },
      { id_sala: 2, nombre: "Sala Efraín Huerta" },
      { id_sala: 3, nombre: "Foro de las Historias" },
      { id_sala: 4, nombre: "Patio de los Cuentos" },
      { id_sala: 5, nombre: "Sala María Grever" },
      { id_sala: 6, nombre: "Pabellón Infantil" },
    ],
    tipos: [
      { id_tipo: 1, nombre: "Presentación Editorial" },
      { id_tipo: 2, nombre: "Conferencia" },
      { id_tipo: 3, nombre: "Taller" },
      { id_tipo: 4, nombre: "Narración Oral" },
      { id_tipo: 5, nombre: "Mesa" },
      { id_tipo: 6, nombre: "Teatro" },
    ],
    ciclos: [
      { id_ciclo: 1, nombre: "Literatura Contemporánea" },
      { id_ciclo: 2, nombre: "Letras Guanajuatenses" },
      { id_ciclo: 3, nombre: "Fomento a la Lectura" },
      { id_ciclo: 4, nombre: "Ciencia y Cultura" },
      { id_ciclo: 5, nombre: "Infancias Creativas" },
    ],
    clasificaciones: [
      { id_clasificacion: 1, rango: "Todo Público" },
      { id_clasificacion: 2, rango: "Infantil (6-12 años)" },
      { id_clasificacion: 3, rango: "Juvenil (13-17 años)" },
      { id_clasificacion: 4, rango: "Adultos (+18 años)" },
    ],
    personas: [
      { id_persona: 1, nombre: "Juan", apellidoPaterno: "Villoro", apellidoMaterno: "Ruiz" },
      { id_persona: 2, nombre: "Cristina", apellidoPaterno: "Rivera", apellidoMaterno: "Garza" },
      { id_persona: 3, nombre: "Benito", apellidoPaterno: "Taibo", apellidoMaterno: "Mahujo" },
      { id_persona: 4, nombre: "Valeria", apellidoPaterno: "Luiselli", apellidoMaterno: null },
      { id_persona: 5, nombre: "Mónica", apellidoPaterno: "Lavín", apellidoMaterno: "Maroto" },
      { id_persona: 6, nombre: "Julieta", apellidoPaterno: "Fierro", apellidoMaterno: "Gossman" },
      { id_persona: 7, nombre: "Antonio", apellidoPaterno: "Ortuño", apellidoMaterno: "Sahagún" },
      { id_persona: 8, nombre: "Elena", apellidoPaterno: "Poniatowska", apellidoMaterno: "Amor" },
    ],
    expositores: [
      { id_expositor: 1, nombre: "Fondo de Cultura Económica", tipo_expositor: "Editorial", numStand: "A-01" },
      { id_expositor: 2, nombre: "Editorial Planeta", tipo_expositor: "Editorial", numStand: "B-12" },
      { id_expositor: 3, nombre: "Penguin Random House", tipo_expositor: "Editorial", numStand: "A-05" },
      { id_expositor: 4, nombre: "Ediciones Era", tipo_expositor: "Editorial Independiente", numStand: "C-08" },
      { id_expositor: 5, nombre: "Instituto Cultural de León", tipo_expositor: "Institución Cultural", numStand: "P-01" },
    ],
    eventos: [
      {
        id_evento: 1,
        titulo: "Crónicas de la ciudad que leemos",
        descripcion:
          "Charla magistral sobre el oficio de la crónica contemporánea, la memoria urbana y el papel de las ferias del libro en la comunidad.",
        fecha_hora_inicio: futureDateISO(1, "11:00"),
        fecha_hora_fin: futureDateISO(1, "12:30"),
        id_sala: 1,
        id_tipo: 2,
        id_clasificacion: 1,
        id_ciclo: 1,
        id_expositor: 1,
        talentos: [
          { id_persona: 1, rol: "Conferencista" },
          { id_persona: 5, rol: "Moderadora" },
        ],
      },
      {
        id_evento: 2,
        titulo: "Presentación: Territorios de la memoria",
        descripcion:
          "Encuentro editorial con lectura en voz alta y sesión de firma de libros sobre narrativa mexicana reciente.",
        fecha_hora_inicio: futureDateISO(2, "17:00"),
        fecha_hora_fin: futureDateISO(2, "18:30"),
        id_sala: 2,
        id_tipo: 1,
        id_clasificacion: 4,
        id_ciclo: 1,
        id_expositor: 3,
        talentos: [{ id_persona: 2, rol: "Autora" }],
      },
      {
        id_evento: 3,
        titulo: "Leer para resistir: encuentro con jóvenes lectores",
        descripcion:
          "Conversatorio dinámico dirigido a estudiantes y promotores de lectura sobre cómo los libros transforman la mirada.",
        fecha_hora_inicio: futureDateISO(3, "12:00"),
        fecha_hora_fin: futureDateISO(3, "13:30"),
        id_sala: 3,
        id_tipo: 5,
        id_clasificacion: 3,
        id_ciclo: 3,
        id_expositor: 2,
        talentos: [
          { id_persona: 3, rol: "Ponente" },
          { id_persona: 7, rol: "Invitado" },
        ],
      },
      {
        id_evento: 4,
        titulo: "Taller de escritura creativa y microficción",
        descripcion:
          "Sesión práctica para construir relatos breves a partir de imágenes, objetos cotidianos y diálogos.",
        fecha_hora_inicio: futureDateISO(4, "10:00"),
        fecha_hora_fin: futureDateISO(4, "12:00"),
        id_sala: 5,
        id_tipo: 3,
        id_clasificacion: 1,
        id_ciclo: 2,
        id_expositor: 4,
        talentos: [{ id_persona: 4, rol: "Tallerista" }],
      },
      {
        id_evento: 5,
        titulo: "El universo contado con estrellas y libros",
        descripcion:
          "Conferencia interactiva de divulgación científica para toda la familia con experimentos sencillos y cuentos astronómicos.",
        fecha_hora_inicio: futureDateISO(5, "16:00"),
        fecha_hora_fin: futureDateISO(5, "17:30"),
        id_sala: 1,
        id_tipo: 2,
        id_clasificacion: 1,
        id_ciclo: 4,
        id_expositor: 5,
        talentos: [{ id_persona: 6, rol: "Divulgadora" }],
      },
      {
        id_evento: 6,
        titulo: "Cuentos que despiertan dragones",
        descripcion:
          "Espectáculo de narración oral escénica para niñas y niños con música en vivo y participación del público.",
        fecha_hora_inicio: futureDateISO(6, "11:30"),
        fecha_hora_fin: futureDateISO(6, "12:30"),
        id_sala: 4,
        id_tipo: 4,
        id_clasificacion: 2,
        id_ciclo: 5,
        id_expositor: 5,
        talentos: [{ id_persona: 8, rol: "Narradora Invitada" }],
      },
    ],
  };
}

const globalForDemo = globalThis as unknown as {
  __fenalDemoStore?: DemoStore;
};

export function getDemoStore(): DemoStore {
  if (!globalForDemo.__fenalDemoStore) {
    globalForDemo.__fenalDemoStore = createInitialStore();
  }
  return globalForDemo.__fenalDemoStore;
}

export function formatDemoEventos(store: DemoStore = getDemoStore()) {
  return store.eventos.map((ev) => {
    const sala = store.salas.find((s) => s.id_sala === ev.id_sala);
    const tipo = store.tipos.find((t) => t.id_tipo === ev.id_tipo);
    const expositor = store.expositores.find(
      (e) => e.id_expositor === ev.id_expositor
    );

    const listaTalentos = ev.talentos.map((t) => {
      const persona = store.personas.find((p) => p.id_persona === t.id_persona);
      const nombreCompleto = persona
        ? `${persona.nombre} ${persona.apellidoPaterno || ""}`.trim()
        : "Participante";
      return {
        id_persona: t.id_persona,
        nombre_completo: nombreCompleto,
        rol: t.rol,
      };
    });

    return {
      id_evento: ev.id_evento,
      titulo: ev.titulo,
      Evento: ev.titulo,
      descripcion: ev.descripcion,
      Lugar: sala?.nombre || "Por definir",
      fecha_hora_inicio: ev.fecha_hora_inicio,
      fecha_hora_fin: ev.fecha_hora_fin,
      Tipo: tipo?.nombre || "General",
      Nombre_Talento: listaTalentos.map((t) => t.nombre_completo).join(", "),
      Rol: listaTalentos.map((t) => t.rol).join(", "),
      Nombre_Expositor: expositor?.nombre || null,
      id_sala: ev.id_sala,
      id_tipo: ev.id_tipo,
      id_clasificacion: ev.id_clasificacion,
      id_ciclo: ev.id_ciclo,
      id_expositor: ev.id_expositor,
      lista_talentos: listaTalentos,
    };
  });
}

// ==========================================
// HELPERS CON FALLBACK AUTOMÁTICO A DEMO STORE
// ==========================================
export async function getEventosList() {
  try {
    const rows = await query({
      query: "SELECT * FROM Cartelera_Detallada ORDER BY id_evento ASC",
      values: [],
    });
    return Array.isArray(rows) ? rows : [];
  } catch {
    return formatDemoEventos();
  }
}

export async function getSalasList(): Promise<DemoSala[]> {
  try {
    const rows = await query({
      query: "SELECT * FROM Sala ORDER BY id_sala ASC",
      values: [],
    });
    return Array.isArray(rows) ? (rows as DemoSala[]) : [];
  } catch {
    return getDemoStore().salas;
  }
}

export async function getTiposList(): Promise<DemoTipo[]> {
  try {
    const rows = await query({
      query: "SELECT * FROM Tipo_Evento ORDER BY id_tipo ASC",
      values: [],
    });
    return Array.isArray(rows) ? (rows as DemoTipo[]) : [];
  } catch {
    return getDemoStore().tipos;
  }
}

export async function getCiclosList(): Promise<DemoCiclo[]> {
  try {
    const rows = await query({
      query: "SELECT * FROM ciclo ORDER BY id_ciclo ASC",
      values: [],
    });
    return Array.isArray(rows) ? (rows as DemoCiclo[]) : [];
  } catch {
    return getDemoStore().ciclos;
  }
}

export async function getClasificacionesList(): Promise<DemoClasificacion[]> {
  try {
    const rows = await query({
      query: "SELECT * FROM clasificacion ORDER BY id_clasificacion ASC",
      values: [],
    });
    return Array.isArray(rows) ? (rows as DemoClasificacion[]) : [];
  } catch {
    return getDemoStore().clasificaciones;
  }
}

export async function getParticipantesList(): Promise<DemoPersona[]> {
  try {
    const rows = await query({
      query: "SELECT * FROM persona ORDER BY id_persona ASC",
      values: [],
    });
    return Array.isArray(rows) ? (rows as DemoPersona[]) : [];
  } catch {
    return getDemoStore().personas;
  }
}

export async function getExpositoresList(): Promise<DemoExpositor[]> {
  try {
    const rows = await query({
      query: "SELECT * FROM Expositor ORDER BY id_expositor ASC",
      values: [],
    });
    return Array.isArray(rows) ? (rows as DemoExpositor[]) : [];
  } catch {
    return getDemoStore().expositores;
  }
}
