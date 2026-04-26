'use client'

import { DataTable } from "@/components/DataTable";
import { Guest, guests } from "@/db/data";
import { ColumnDef } from "@tanstack/react-table";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";


export const Colunas = (router: ReturnType<typeof useRouter>): ColumnDef<Guest>[] => [
    {
        accessorKey: "nome",
        header: "Nome",
        cell: ({ row }) => (
            <span className="font-semibold">{row.getValue("nome")}</span>
        )
    },
    {
        accessorKey: "sobrenome",
        header: "Sobrenome",
    },
    {
        accessorKey: "mesa",
        header: "Mesa",
        cell: ({ row }) => (
            <Badge variant="outline">Mesa {row.getValue("mesa")}</Badge>
        )
    },
    {
        accessorKey: "telefone",
        header: "Telefone",
        cell: ({ row }) => (
            <span>{row.getValue("telefone")}</span>
        )
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const status = row.getValue("status") as string
            return (
                <Badge>
                    {status}
                </Badge>
            )
        }
    },
    {
        id: "acoes",
        header: "Ações",
        cell: ({row}) => {
            const convidado = row.original
            return (
                <Button variant="ghost" size="sm" onClick={() => router.push(`/convidados/${convidado.id}`)}>
                    <Eye size={16} /> 
                    Ver
                </Button>
            )
        }
    }
]

export default function Convidado() {
    const router = useRouter()
    const [lista, setLista] = useState<Guest[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setTimeout(() => {
            setLista(guests)
            setLoading(false)
        }, 800)
    }, [])

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <p className="text-zinc-900 animate-pulse">Carregando Convidados...</p>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h2 className="text-2xl font-bold">Convidados</h2>
                <p className="text-muted-foreground mt-1">Lista de todos os convidados</p>
            </div>
            <DataTable colunas={Colunas(router)} data={lista} />
        </div>
    )
}