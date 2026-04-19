import Link from "next/link";

export default function NotFound() {
    return (
        <div className="items-center">
            <p>ERRO</p>
            <h2>Página não encontrada</h2>
            <Link
                href="/"
            >
                Voltar Para O Dashboard
            </Link>
        </div>
    )
}