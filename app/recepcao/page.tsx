'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Guest, guests } from "@/db/data";
import { CheckCircle, Hash, RockingChair } from "lucide-react";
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
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Confirmar',
            cancelButtonText: 'Cancelar',
            background: '#fff',
            color: '#000000',
            confirmButtonColor: '#000000'
        });

        if (confirmacao.isConfirmed) {

        }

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
                <h2 className="text-black">Recepção</h2>
                <p className="text-zinc-600 mt-1">Busque e confirme a presença dos convidados</p>
            </div>

            <div>
                <input
                    type="text"
                    placeholder="Buscar por nome ou CPF"
                    value={busca}
                    onChange={e => setBusca(e.target.value)}
                    className="w-full border border-black rounded-xl pl-9 pr-4 py-3 text-black"
                />
            </div>

            <div className="flex flex-col gap-3">
                {resultado.length === 0 ? (
                    <p className="text-sm text-center py-8">Nenhum convidado encontrado</p>
                ) : (
                    resultado.map(guest => (
                        <div key={guest.id}>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Confirmar Presença</CardTitle>
                                    <CardDescription>{guest.nome} {guest.sobrenome}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-3">
                                        <Hash size={16} />
                                        <span className="text-sm w-16">CPF</span>
                                        <span className="font-medium">{guest.cpf}</span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <RockingChair size={16} />
                                        <span className="text-sm w-16">Mesa</span>
                                        <span className="font-medium">{guest.mesa}</span>
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button 
                                        onClick={() => confirmarPresença(guest)}
                                    >
                                        Confirmar Presença
                                    </Button>
                                </CardFooter>
                            </Card>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}