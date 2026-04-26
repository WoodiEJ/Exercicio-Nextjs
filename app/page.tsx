import { Chart } from "@/components/Chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { guests } from "@/db/data";
import { UserCheck, Users, UserX } from "lucide-react";

export default function Home() {
  const total = guests.length;
  const confirmados = guests.filter(g => g.status === 'Confirmado').length;
  const pendentes = guests.filter(g => g.status === 'Pendente').length

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p className="text-muted-foreground mt-1">Visão geral do evento</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total</CardTitle>
              <Users size={16} className="text-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{total}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Confirmados</CardTitle>
              <UserCheck size={16} className="text-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">{confirmados}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
              <UserX size={16} className="text-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-500">{pendentes}</p>
            </CardContent>
          </Card>
        </div>

        <div className="col-span-2">
          <Chart />
        </div>
      </div>
    </div>
  )
}
