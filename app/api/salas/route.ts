import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getDemoStore, getSalasList } from "@/lib/demo-store";

export async function GET() {
  const salas = await getSalasList();
  return NextResponse.json(salas);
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
        query: "INSERT INTO Sala (nombre) VALUES (?)",
        values: [nombre],
      });

      return NextResponse.json({
        id: result.insertId,
        nombre: nombre,
        message: "Sala creada exitosamente",
      });
    } catch {
      const store = getDemoStore();
      const nextId =
        store.salas.reduce((max, s) => Math.max(max, s.id_sala), 0) + 1;
      store.salas.push({ id_sala: nextId, nombre });
      return NextResponse.json({
        id: nextId,
        nombre,
        message: "Sala creada exitosamente",
      });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}