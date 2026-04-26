import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { guests } from "@/db/data";
import { ArrowLeft, Hash, Mail, Phone, RockingChair } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
    params: Promise<{ id: string }>
}

export default async function ConvidadoDetalhe({ params }: Props) {
    const { id } = await params;
    const convidado = guests.find(g => g.id === id)

    if (!convidado) {
        notFound();
    }

    return (
        <div className="flex flex-col gap-6 max-w-xl">
            <Link
                href='/convidados'
                className="flex items-center gap-2 text-zinc-800"
            >
                <ArrowLeft size={16} />
                Voltar para lista
            </Link>

            <Card>
                <CardHeader className="border-b pb-4">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">
                            <h2 className="font-bold">{convidado.nome} {convidado.sobrenome}</h2>
                        </CardTitle>
                        <Badge>{convidado.status}</Badge>
                    </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 pt-4">
                    <div className="flex items-center gap-3">
                        <Hash size={16}/>
                        <span className="text-sm w-16">CPF</span>
                        <span className="font-medium">{convidado.cpf}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <Mail size={16}/>
                        <span className="text-sm w-16">Email</span>
                        <span className="font-medium">{convidado.email}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <Phone size={16}/>
                        <span className="text-sm w-16">Telefone</span>
                        <span className="font-medium">{convidado.telefone}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <RockingChair size={16}/>
                        <span className="text-sm w-16">Mesa</span>
                        <span className="font-medium">{convidado.mesa}</span>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}