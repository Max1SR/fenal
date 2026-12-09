import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getDemoStore, getExpositoresList } from "@/lib/demo-store";

export async function GET() {
  const expositores = await getExpositoresList();
  return NextResponse.json(expositores);
}

// ==========================================
// MÉTODO POST: CREAR NUEVO EXPOSITOR
// ==========================================
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, tipo_expositor, numStand } = body;

    if (!nombre || !tipo_expositor) {
      return NextResponse.json(
        { message: "Faltan datos obligatorios (Nombre o Giro)" },
        { status: 400 }
      );
    }

    try {
      const result: any = await query({
        query:
          "INSERT INTO Expositor (nombre, tipo_expositor, numStand) VALUES (?, ?, ?)",
        values: [nombre, tipo_expositor, numStand || null],
      });

      return NextResponse.json({
        message: "Expositor creado con éxito",
        id: result.insertId,
      });
    } catch {
      const store = getDemoStore();
      const nextId =
        store.expositores.reduce((max, e) => Math.max(max, e.id_expositor), 0) +
        1;
      store.expositores.push({
        id_expositor: nextId,
        nombre,
        tipo_expositor,
        numStand: numStand || null,
      });
      return NextResponse.json({
        message: "Expositor creado con éxito",
        id: nextId,
      });
    }
  } catch (error: any) {
    console.error("Error al crear expositor:", error);
    return NextResponse.json(
      { error: "Error interno: " + error.message },
      { status: 500 }
    );
  }
}