'use client'

import { Guest, guests } from "@/db/data";
import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Convidado() {
    const [lista, setLista] = useState<Guest[]>([])
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        setTimeout(() => {
            setLista(guests)
            setLoading(false)
        }, 800)
    }, [])

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <p className="text-zinc-400 animate-pulse">Carregando Convidados...</p>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h2 className="text-2xl font-bold text-white">Lista de convidados</h2>
                <p className="text-zinc-400 mt-1">{lista.length} convidados cadastrados</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border border-zinc-800 text-zinc-400 text-left">
                            <th className="px-4 py-3">Nome</th>
                            <th className="px-4 py-3">CPF</th>
                            <th className="px-4 py-3">Mesa</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Ver</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lista.map((guests) => (
                            <tr
                                key={guests.id}
                                className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors"
                            >
                                <td className="px-4 py-3 text-white">
                                    {guests.nome} {guests.sobrenome}
                                </td>
                                <td className="px-4 py-4 text-white">{guests.cpf}</td>
                                <td className="px-4 py-4 text-white">Mesa {guests.mesa}</td>
                                <td className="px-4 py-4 text-white">
                                    <span className="text-white">
                                        {guests.status}
                                    </span>
                                </td>
                                <td className="px-4 py-4">
                                    <button
                                        onClick={() => router.push(`/convidados/${guests.id}`)}
                                        className="text-white"
                                    >
                                        <Eye size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}