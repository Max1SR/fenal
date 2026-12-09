import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getDemoStore, getTiposList } from "@/lib/demo-store";

export async function GET() {
  const tipos = await getTiposList();
  return NextResponse.json(tipos);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre } = body;

    if (!nombre) {
      return NextResponse.json(
        { message: "El nombre es obligatorio" },
        { status: 400 }
      );
    }

    try {
      const result: any = await query({
        query: "INSERT INTO Tipo_Evento (nombre) VALUES (?)",
        values: [nombre],
      });

      return NextResponse.json({
        id: result.insertId,
        nombre: nombre,
        message: "Tipo de evento creado exitosamente",
      });
    } catch {
      const store = getDemoStore();
      const nextId =
        store.tipos.reduce((max, t) => Math.max(max, t.id_tipo), 0) + 1;
      store.tipos.push({ id_tipo: nextId, nombre });
      return NextResponse.json({
        id: nextId,
        nombre,
        message: "Tipo de evento creado exitosamente",
      });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
