'use client'

import { ColumnDef } from "@tanstack/react-table"

export type Guest = {
    id: string;
    nome: string;
    sobrenome: string;
    cpf: string;
    email: string;
    telefone: string;
    mesa: number;
    status: "Pendente" | "Confirmado"
}

export const Colunas: ColumnDef<Guest>[] = [
    {
        accessorKey: "nome",
        header: "Nome"
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({row}) => {
            const status = row.getValue("status") as string
            return (
                <span>
                    {status}
                </span>
            )
        }
    }
]