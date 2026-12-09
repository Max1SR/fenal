import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import CreateEventoForm from "@/components/ui/evento/CreateEventoForm";

import { columns, Evento } from "./columns";
import { DataTable } from "@/components/ui/data-table";

import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getEventos(): Promise<Evento[]> {
  try {
    const eventos = await query({
      query: "SELECT * FROM Cartelera_Detallada ORDER BY id_evento ASC",
      values: [],
    });
    return Array.isArray(eventos) ? (eventos as Evento[]) : [];
  } catch (error) {
    console.error("Error cargando eventos:", error);
    return [];
  }
}

async function getCatalogos() {
  try {
    const [salas, tipos, clasificaciones, ciclos, expositores, personas] =
      await Promise.all([
        query({
          query: "SELECT id_sala, nombre FROM Sala ORDER BY nombre",
          values: [],
        }),
        query({
          query: "SELECT id_tipo, nombre FROM Tipo_Evento ORDER BY nombre",
          values: [],
        }),
        query({
          query:
            "SELECT id_clasificacion, rango AS nombre FROM Clasificacion ORDER BY rango",
          values: [],
        }),
        query({
          query: "SELECT id_ciclo, nombre FROM Ciclo ORDER BY nombre",
          values: [],
        }),
        query({
          query: "SELECT id_expositor, nombre FROM Expositor ORDER BY nombre",
          values: [],
        }),
        query({
          query:
            "SELECT id_persona, nombre, apellidoPaterno FROM Persona ORDER BY nombre",
          values: [],
        }),
      ]);

    return {
      salas: Array.isArray(salas) ? (salas as any[]) : [],
      tipos: Array.isArray(tipos) ? (tipos as any[]) : [],
      clasificaciones: Array.isArray(clasificaciones)
        ? (clasificaciones as any[])
        : [],
      ciclos: Array.isArray(ciclos) ? (ciclos as any[]) : [],
      expositores: Array.isArray(expositores) ? (expositores as any[]) : [],
      personas: Array.isArray(personas) ? (personas as any[]) : [],
    };
  } catch (error) {
    console.error("Error cargando catálogos:", error);
    return {
      salas: [],
      tipos: [],
      clasificaciones: [],
      ciclos: [],
      expositores: [],
      personas: [],
    };
  }
}

export default async function EventosPage() {
  // Ejecutamos las dos cargas de datos
  const eventos = await getEventos();
  const catalogos = await getCatalogos();

  return (
    <main className="flex min-h-screen flex-col items-center p-5 px-10">
      <div className="w-full ">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-2xl font-bold">Gestión de Eventos</h1>

          <Dialog>
            <DialogTrigger asChild>
              <Button>+ Nuevo Evento</Button>
            </DialogTrigger>

            {/* EL MODAL CON EL FORMULARIO */}
            <DialogContent className="sm:max-w-3xl max-h-[95vh] overflow-y-auto">
              {" "}
              <DialogHeader>
                <DialogTitle>Agregar Evento</DialogTitle>
                <DialogDescription>
                  Llena los detalles del evento, asigna horarios y sala.
                </DialogDescription>
              </DialogHeader>
              <CreateEventoForm
                salas={catalogos.salas}
                tipos={catalogos.tipos}
                clasificaciones={catalogos.clasificaciones}
                ciclos={catalogos.ciclos}
                expositores={catalogos.expositores}
                personas={catalogos.personas}
              />
            </DialogContent>
          </Dialog>
        </div>
        <DataTable columns={columns} data={eventos} searchKey="Evento" w="" />
      </div>
    </main>
  );
}
