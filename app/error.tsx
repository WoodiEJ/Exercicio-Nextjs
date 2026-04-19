'use client'

interface Props {
    error: Error;
    reset: () => void;
}

export default function Error({ error, reset }: Props) {
    return (
        <div className="items-center">
            <p>ERRO</p>
            <h2>Algo deu errado</h2>
            <p>{error.message}</p>
            <button
                onClick={reset}
            >
                Tentar Novamente
            </button>
        </div>
    )
}