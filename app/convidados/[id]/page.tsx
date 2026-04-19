import { guests } from "@/db/data";
import { ArrowLeft, Hash, Mail, Phone, RockingChair } from "lucide-react";
import  Link  from "next/link";
import { notFound } from "next/navigation";

interface Props {
    params: Promise<{ id: string }>
}

export default async function ConvidadoDetalhe({ params }: Props) {
    const {id} = await params;
    const convidado = guests.find(g => g.id === id)

    if (!convidado) {
        notFound();
    }

    return (
        <div className="flex flex-col gap-6 max-w-xl">
            <Link
                href='/convidados'
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm w-fit"
            >
                <ArrowLeft size={16} />
                Voltar para lista
            </Link>

            <div>
                <h2 className="text-2xl font-bold text-white">{convidado.nome} {convidado.sobrenome}</h2>
                <span className="mt-2 inline-block px-3 py-1 rounded-full">{convidado.status}</span>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <Hash />
                    <span className="text-sm w-16">CPF</span>
                    <span>{convidado.cpf}</span>
                </div>

                <div className="flex items-center gap-3">
                    <Mail />
                    <span className="text-sm w-16">Email</span>
                    <span>{convidado.email}</span>
                </div>

                <div className="flex items-center gap-3">
                    <Phone />
                    <span className="text-sm w-16">Telefone</span>
                    <span>{convidado.telefone}</span>
                </div>

                <div className="flex items-center gap-3">
                    <RockingChair />
                    <span className="text-sm w-16">Mesa</span>
                    <span>Mesa {convidado.mesa}</span>
                </div>
            </div>
        </div>
    )
}