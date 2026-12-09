import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { validateEventoDates } from "@/lib/evento-dates";
import { formatDemoEventos, getDemoStore } from "@/lib/demo-store";

// ==========================================
// GET: Obtener todos los eventos
// ==========================================
export async function GET() {
  try {
    const eventos = await query({
      query: "SELECT * FROM Cartelera_Detallada ORDER BY id_evento ASC",
      values: [],
    });
    return NextResponse.json(eventos);
  } catch {
    return NextResponse.json(formatDemoEventos());
  }
}

// ==========================================
// POST: Crear Evento (Expositor Simple + Talentos Múltiples)
// ==========================================
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      titulo,
      descripcion,
      fecha_hora_inicio,
      fecha_hora_fin,
      id_sala,
      id_tipo,
      id_clasificacion,
      id_ciclo,

      // CAMBIO 1: Recibimos id_expositor como un valor simple (1 a 1)
      id_expositor,

      // CAMBIO 2: Mantenemos el array de talentos (Muchos a Muchos)
      talentos_ids,
    } = body;

    // --- VALIDACIONES ---
    if (!titulo || !fecha_hora_inicio) {
      return NextResponse.json(
        { message: "El título y la fecha de inicio son obligatorios." },
        { status: 400 }
      );
    }

    const dateError = validateEventoDates(fecha_hora_inicio, fecha_hora_fin);
    if (dateError) {
      return NextResponse.json({ message: dateError }, { status: 400 });
    }

    // Validación de traslape de sala + inserción (con fallback en memoria si no hay MySQL)
    try {
      if (id_sala && fecha_hora_fin) {
        const overlapCheck: any = await query({
          query: `
              SELECT id_evento FROM Evento 
              WHERE id_sala = ? 
              AND (
                  (fecha_hora_inicio < ? AND fecha_hora_fin > ?)
              )
          `,
          values: [id_sala, fecha_hora_fin, fecha_hora_inicio],
        });

        if (Array.isArray(overlapCheck) && overlapCheck.length > 0) {
          return NextResponse.json(
            { message: "La sala ya está ocupada en ese horario." },
            { status: 409 }
          );
        }
      }

      const result: any = await query({
        query: `
          INSERT INTO Evento (
              titulo, descripcion, fecha_hora_inicio, fecha_hora_fin, 
              id_sala, id_tipo, id_clasificacion, id_ciclo, 
              id_expositor
          ) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        values: [
          titulo,
          descripcion || null,
          fecha_hora_inicio,
          fecha_hora_fin || null,
          id_sala || null,
          id_tipo || null,
          id_clasificacion || null,
          id_ciclo || null,
          id_expositor || null,
        ],
      });

      const newEventId = result.insertId;

      if (talentos_ids && Array.isArray(talentos_ids)) {
        for (const item of talentos_ids) {
          await query({
            query:
              "INSERT INTO Evento_Persona (id_evento, id_persona, rol) VALUES (?, ?, ?)",
            values: [newEventId, item.id_persona, item.rol],
          });
        }
      }

      return NextResponse.json({
        id: newEventId,
        message: "Evento creado exitosamente",
      });
    } catch (dbError: any) {
      if (
        dbError?.code === "ER_NO_REFERENCED_ROW_2" ||
        dbError?.message?.includes("foreign key")
      ) {
        return NextResponse.json(
          {
            message:
              "Error: Datos inválidos (Sala, Ciclo o Expositor no existe).",
          },
          { status: 400 }
        );
      }

      // Fallback en memoria cuando no hay conexión a MySQL
      const store = getDemoStore();
      const nextId =
        store.eventos.reduce((max, e) => Math.max(max, e.id_evento), 0) + 1;
      store.eventos.push({
        id_evento: nextId,
        titulo,
        descripcion: descripcion || null,
        fecha_hora_inicio,
        fecha_hora_fin: fecha_hora_fin || null,
        id_sala: id_sala ? Number(id_sala) : null,
        id_tipo: id_tipo ? Number(id_tipo) : null,
        id_clasificacion: id_clasificacion ? Number(id_clasificacion) : null,
        id_ciclo: id_ciclo ? Number(id_ciclo) : null,
        id_expositor: id_expositor ? Number(id_expositor) : null,
        talentos: Array.isArray(talentos_ids)
          ? talentos_ids.map((t: any) => ({
              id_persona: Number(t.id_persona),
              rol: t.rol || "Participante",
            }))
          : [],
      });

      return NextResponse.json({
        id: nextId,
        message: "Evento creado exitosamente",
      });
    }
  } catch (error: any) {
    console.error("Error creando evento:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
