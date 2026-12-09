import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import CreateTipoForm from "@/components/ui/tipo/CreateTipoForm";

import { columns, Tipo } from "./columns"; 
import { DataTable } from "@/components/ui/data-table"; 
import { getTiposList } from "@/lib/demo-store";

export const dynamic = "force-dynamic";

async function getTipo(): Promise<Tipo[]> {
  return (await getTiposList()) as Tipo[];
}

export default async function TipoPage() {
  const tipo = await getTipo();

  return (
    <main className="flex min-h-screen flex-col items-center p-6 px-10">
      <div className="w-full max-w-4xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Gestión de Tipos de Evento</h1>

          <Dialog>
            <DialogTrigger asChild>
              <Button>+ Nueva Tipo de Evento</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Agregar Tipo de Evento</DialogTitle>
                <DialogDescription>
                  Ingresa el nombre del nuevo tipo de Evento.
                </DialogDescription>
              </DialogHeader>
              <CreateTipoForm />
            </DialogContent>
          </Dialog>
        </div>
        <DataTable
          columns={columns}
          data={tipo}
          searchKey="nombre" 
          w=""
        />
      </div>
    </main>
  );
}
