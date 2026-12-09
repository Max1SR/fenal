import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getDemoStore, getParticipantesList } from "@/lib/demo-store";

export async function GET() {
  const personas = await getParticipantesList();
  return NextResponse.json(personas);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, apellidoPat, apellidoMat } = body;

    if (!nombre) {
      return NextResponse.json(
        { message: "Ingrese un nombre" },
        { status: 400 }
      );
    }

    try {
      const result: any = await query({
        query:
          "INSERT INTO persona (nombre, apellidoPaterno, apellidoMaterno) VALUES (?, ?, ?)",
        values: [nombre, apellidoPat, apellidoMat || null],
      });

      return NextResponse.json({
        message: "Persona creada con éxito",
        id: result.insertId,
      });
    } catch {
      const store = getDemoStore();
      const nextId =
        store.personas.reduce((max, p) => Math.max(max, p.id_persona), 0) + 1;
      store.personas.push({
        id_persona: nextId,
        nombre,
        apellidoPaterno: apellidoPat || "",
        apellidoMaterno: apellidoMat || null,
      });
      return NextResponse.json({
        message: "Persona creada con éxito",
        id: nextId,
      });
    }
  } catch (error: any) {
    console.error("Error al crear persona:", error);
    return NextResponse.json(
      { error: "Error interno: " + error.message },
      { status: 500 }
    );
  }
}
