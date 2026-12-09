import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getCiclosList, getDemoStore } from "@/lib/demo-store";

export async function GET() {
  const ciclos = await getCiclosList();
  return NextResponse.json(ciclos);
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
        query: "INSERT INTO Ciclo (nombre) VALUES (?)",
        values: [nombre],
      });

      return NextResponse.json({
        id: result.insertId,
        nombre: nombre,
        message: "Ciclo de evento creado exitosamente",
      });
    } catch {
      const store = getDemoStore();
      const nextId =
        store.ciclos.reduce((max, c) => Math.max(max, c.id_ciclo), 0) + 1;
      store.ciclos.push({ id_ciclo: nextId, nombre });
      return NextResponse.json({
        id: nextId,
        nombre,
        message: "Ciclo de evento creado exitosamente",
      });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
