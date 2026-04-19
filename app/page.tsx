import Chart from "@/components/Chart";
import { guests } from "@/db/data";
import { UserCheck, Users, UserX } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const total = guests.length;
  const confirmados = guests.filter(g => g.status === 'Confirmado').length;
  const pendentes = guests.filter(g =>  g.status === 'Pendente').length
  const percentual = Math.round((confirmados / total) * 100);
  
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Dashboard</h2>
        <p className="text-zinc-400 mt-1">Visão geral do evento</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="bg-blue-600/20 p-3 rounded-lg">
            <Users size={22} className="text-blue-200" />
          </div>
          <div>
            <p>Total de Convidados</p>
            <p>{total}</p>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="bg-green-600/20 p-3 rounded-lg">
            <UserCheck size={22} className="text-green-400" />
          </div>

          <div>
            <p>Confirmados</p>
            <p>{confirmados}</p>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="bg-yellow-600/20 p-3 rounded-lg">
            <UserX size={22} className="text-yellow-400" />
          </div>

          <div>
            <p>Pendentes</p>
            <p>{pendentes}</p>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h3>Comparecimento</h3>
        <p>{percentual}% dos Convidados confirmarem presença</p>
        <Chart confirmados={confirmados} pendentes={pendentes} />
      </div>
    </div>
  );
}
