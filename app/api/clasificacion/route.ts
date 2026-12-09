import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getClasificacionesList, getDemoStore } from "@/lib/demo-store";

export async function GET() {
  const clasificaciones = await getClasificacionesList();
  return NextResponse.json(clasificaciones);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { rango } = body;

    if (!rango) {
      return NextResponse.json(
        { message: "El rango es obligatorio" },
        { status: 400 }
      );
    }

    try {
      const result: any = await query({
        query: "INSERT INTO clasificacion (rango) VALUES (?)",
        values: [rango],
      });

      return NextResponse.json({
        id: result.insertId,
        rango: rango,
        message: "Clasificación creada exitosamente",
      });
    } catch {
      const store = getDemoStore();
      const nextId =
        store.clasificaciones.reduce(
          (max, c) => Math.max(max, c.id_clasificacion),
          0
        ) + 1;
      store.clasificaciones.push({ id_clasificacion: nextId, rango });
      return NextResponse.json({
        id: nextId,
        rango,
        message: "Clasificación creada exitosamente",
      });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
