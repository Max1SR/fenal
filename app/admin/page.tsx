import Link from "next/link";
import { ArrowLeft, Calendar, Users, Landmark, MapPinHouse } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomeAdmin() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 gap-6">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-slate-900">
          Panel de Administración FENAL
        </h1>
        <p className="text-slate-500">
          Selecciona una sección para gestionar la cartelera y sus catálogos.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">
        <Button asChild variant="outline" className="h-14 justify-start gap-3">
          <Link href="/admin/evento">
            <Calendar className="h-5 w-5 text-purple-600" />
            Gestionar Eventos
          </Link>
        </Button>
        <Button asChild variant="outline" className="h-14 justify-start gap-3">
          <Link href="/admin/participantes">
            <Users className="h-5 w-5 text-blue-600" />
            Gestionar Participantes
          </Link>
        </Button>
        <Button asChild variant="outline" className="h-14 justify-start gap-3">
          <Link href="/admin/expositores">
            <Landmark className="h-5 w-5 text-emerald-600" />
            Gestionar Expositores
          </Link>
        </Button>
        <Button asChild variant="outline" className="h-14 justify-start gap-3">
          <Link href="/admin/salas">
            <MapPinHouse className="h-5 w-5 text-amber-600" />
            Gestionar Salas
          </Link>
        </Button>
      </div>

      <Button asChild>
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver al inicio (Cartelera)
        </Link>
      </Button>
    </main>
  );
}
