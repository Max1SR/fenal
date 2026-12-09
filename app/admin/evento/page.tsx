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

import {
  getCiclosList,
  getClasificacionesList,
  getEventosList,
  getExpositoresList,
  getParticipantesList,
  getSalasList,
  getTiposList,
} from "@/lib/demo-store";

export const dynamic = "force-dynamic";

async function getEventos(): Promise<Evento[]> {
  return (await getEventosList()) as Evento[];
}

async function getCatalogos() {
  const [salas, tipos, clasificaciones, ciclos, expositores, personas] =
    await Promise.all([
      getSalasList(),
      getTiposList(),
      getClasificacionesList(),
      getCiclosList(),
      getExpositoresList(),
      getParticipantesList(),
    ]);

  return {
    salas,
    tipos,
    clasificaciones: clasificaciones.map((c) => ({
      id_clasificacion: c.id_clasificacion,
      nombre: c.rango,
      rango: c.rango,
    })),
    ciclos,
    expositores,
    personas,
  };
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
