import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { validateEventoDates } from "@/lib/evento-dates";
import { getDemoStore } from "@/lib/demo-store";

interface Props {
  params: Promise<{ id: string }>;
}

// ==========================================
// MÉTODO PUT: ACTUALIZAR EVENTO
// ==========================================
export async function PUT(request: Request, { params }: Props) {
  try {
    const { id } = await params;
    const idEvento = parseInt(id);
    const body = await request.json();

    // Log para verificar qué llega
    console.log("--> PUT Body:", body);

    const {
      titulo,
      descripcion,
      fecha_hora_inicio,
      fecha_hora_fin,
      id_sala,
      id_tipo,
      id_clasificacion,
      id_ciclo,
      id_expositor,
      talentos_ids,
    } = body;

    // --- 1. VALIDACIONES ---
    if (!titulo || !fecha_hora_inicio) {
      return NextResponse.json(
        { message: "Falta título o inicio" },
        { status: 400 }
      );
    }

    const dateError = validateEventoDates(fecha_hora_inicio, fecha_hora_fin);
    if (dateError) {
      return NextResponse.json({ message: dateError }, { status: 400 });
    }

    // --- 2. LIMPIEZA DE FECHAS (CRÍTICO) ---
    // MySQL odia la 'T' y la 'Z'. Cortamos el string a 19 caracteres: "YYYY-MM-DD HH:MM:SS"
    const limpiarFecha = (fecha: string) => {
      if (!fecha) return null;
      return fecha.replace("T", " ").slice(0, 19);
    };

    const inicioSQL = limpiarFecha(fecha_hora_inicio);
    const finSQL = limpiarFecha(fecha_hora_fin);

    console.log("--> Fechas Limpias:", { inicioSQL, finSQL }); // Verás esto en la consola

    // --- 3. CONVERSIÓN DE IDs ---
    // Si viene "2" lo hace 2. Si viene "" o 0 lo hace null.
    const expositorSQL = id_expositor ? parseInt(id_expositor) : null;
    const salaSQL = id_sala ? parseInt(id_sala) : null;
    const tipoSQL = id_tipo ? parseInt(id_tipo) : null;
    const clasifSQL = id_clasificacion ? parseInt(id_clasificacion) : null;
    const cicloSQL = id_ciclo ? parseInt(id_ciclo) : null;

    // --- 4. ACTUALIZAR TABLA PRINCIPAL (con fallback en memoria) ---
    try {
      await query({
        query: `
          UPDATE Evento SET 
            titulo = ?, 
            descripcion = ?, 
            fecha_hora_inicio = ?, 
            fecha_hora_fin = ?, 
            id_sala = ?, 
            id_tipo = ?, 
            id_clasificacion = ?, 
            id_ciclo = ?,
            id_expositor = ?
          WHERE id_evento = ?
        `,
        values: [
          titulo,
          descripcion || null,
          inicioSQL,
          finSQL,
          salaSQL,
          tipoSQL,
          clasifSQL,
          cicloSQL,
          expositorSQL,
          idEvento,
        ],
      });

      if (talentos_ids !== undefined) {
        await query({
          query: "DELETE FROM Evento_Persona WHERE id_evento = ?",
          values: [idEvento],
        });

        if (Array.isArray(talentos_ids) && talentos_ids.length > 0) {
          for (const item of talentos_ids) {
            const rolSeguro = item.rol
              ? item.rol.substring(0, 50)
              : "Participante";

            await query({
              query:
                "INSERT INTO Evento_Persona (id_evento, id_persona, rol) VALUES (?, ?, ?)",
              values: [idEvento, item.id_persona, rolSeguro],
            });
          }
        }
      }
    } catch {
      const store = getDemoStore();
      const idx = store.eventos.findIndex((e) => e.id_evento === idEvento);
      if (idx !== -1) {
        store.eventos[idx] = {
          ...store.eventos[idx],
          titulo,
          descripcion: descripcion || null,
          fecha_hora_inicio,
          fecha_hora_fin: fecha_hora_fin || null,
          id_sala: salaSQL,
          id_tipo: tipoSQL,
          id_clasificacion: clasifSQL,
          id_ciclo: cicloSQL,
          id_expositor: expositorSQL,
          talentos: Array.isArray(talentos_ids)
            ? talentos_ids.map((t: any) => ({
                id_persona: Number(t.id_persona),
                rol: t.rol || "Participante",
              }))
            : store.eventos[idx].talentos,
        };
      }
    }

    return NextResponse.json({ message: "Actualizado correctamente" });
  } catch (error: any) {
    console.error("❌ ERROR PUT:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE (Sin cambios, funciona bien)
export async function DELETE(request: Request, { params }: Props) {
  try {
    const { id } = await params;
    const idEvento = parseInt(id);
    try {
      await query({
        query: "DELETE FROM Evento_Persona WHERE id_evento = ?",
        values: [idEvento],
      });
      await query({
        query: "DELETE FROM Evento WHERE id_evento = ?",
        values: [idEvento],
      });
    } catch {
      const store = getDemoStore();
      store.eventos = store.eventos.filter((e) => e.id_evento !== idEvento);
    }
    return NextResponse.json({ message: "Eliminado" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
