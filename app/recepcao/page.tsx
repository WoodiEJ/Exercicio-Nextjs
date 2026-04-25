'use client'

import { Guest, guests } from "@/db/data";
import { CheckCircle } from "lucide-react";
import { useState } from "react"
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";

export default function Recepcao() {
    const [busca, setBusca] = useState('');
    const resultado = guests.filter(
        g => `${g.nome} ${g.sobrenome}`.toLowerCase().includes(busca.toLowerCase()) || g.cpf.includes(busca)
    )

    async function confirmarPresença(guests: Guest) {
        const confirmacao = await Swal.fire({
            title: 'Confirmar Presença?',
            text: `${guests.nome} ${guests.sobrenome} / ${guests.cpf} -- ${guests.mesa}`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Confirmar',
            cancelButtonText: 'Cancelar',
            background: '#18181b',
            color: '#fff',
            confirmButtonColor: '#1B98E0'
        });

        if (confirmacao.isConfirmed) {
            toast.success(`Presença de ${guests.nome} confirmada!`, {
                style: {
                    background: '#18181b',
                    color: '#fff',
                    border: '1px solid #3f3f46'
                }
            })
        }
    }

    return (
        <div className="flex flex-col gap-6 max-w-lg mx-auto">
            <Toaster position="top-right" />

            <div>
                <h2 className="text-white font-bold">Recepção</h2>
                <p className="text-zinc-400 mt-1">Busque e confirme a presença dos convidados</p>
            </div>

            <div>
                <input 
                    type="text"
                    placeholder="Buscar por nome ou CPF"
                    value={busca}
                    onChange={e => setBusca(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-3 text-white text-sm text-white"
                />
            </div>

            <div className="flex flex-col gap-3">
                {resultado.length === 0 ? (
                    <p className="text-sm text-center py-8">Nenhum convidado encontrado</p>
                ) : (
                    resultado.map(guest => (
                        <div
                            key={guest.id}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center justify-between"
                        >
                            <div>
                                <p className="text-white">{guest.nome} {guest.sobrenome}</p>
                                <p className="text-white">Mesa {guest.mesa} -- {guest.cpf}</p>
                                
                                <span className="text-white">{guest.status}</span>
                            </div>

                            <button
                                onClick={() => confirmarPresença(guest)}
                                className="bg-blue-600 flex items-center gap-3 rounded-lg text-sm py-2"
                            >
                                <CheckCircle size={16} />
                                Confirmar
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}