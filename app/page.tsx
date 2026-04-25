import Chart from "@/components/Chart";
import { Card, CardContent } from "@/components/ui/card";
import { guests } from "@/db/data";
import { UserCheck, Users, UserX } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const total = guests.length;
  const confirmados = guests.filter(g => g.status === 'Confirmado').length;
  const pendentes = guests.filter(g => g.status === 'Pendente').length
  const percentual = Math.round((confirmados / total) * 100);

  return (
    <div className="flex flex-col gap-8 items-center justify-center text-center">
      <div>
        <h2 className="text-2xl font-bold text-white items-center text-center">Dashboard</h2>
        <p className="text-zinc-400 mt-1 items-center text-center">Visão geral do evento</p>
      </div>

      <div className="grid grid-cols-3 gap-5 flex">
        <Card>
          <CardContent>
            <Users size={16} />
            Total {total}
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <UserCheck size={16} />
            Confirmados {confirmados}
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <UserX size={16} />
            Pendentes {pendentes}
          </CardContent>
        </Card>
      </div>

      <div className=" border-white rounded-xl p-6">
        <h3>Comparecimento</h3>
        <p>{percentual}% dos Convidados confirmarem presença</p>
        <Chart confirmados={confirmados} pendentes={pendentes} />
      </div>
    </div>
  );
}
