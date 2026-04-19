export interface Guest {
    id: string;
    nome: string;
    sobrenome: string;
    cpf: string;
    email: string;
    telefone: string;
    mesa: number;
    status: "Pendente" | "Confirmado"
}

export const guests: Guest[] = [
    {
        id: '1',
        nome: 'Ana',
        sobrenome: 'Silva',
        cpf: '123.456.789-00',
        email: 'ana.silva@email.com',
        telefone: '(54) 99101-2345',
        mesa: 1,
        status: 'Confirmado',
    },
    {
        id: '2',
        nome: 'Carlos',
        sobrenome: 'Oliveira',
        cpf: '987.654.321-00',
        email: 'carlos.oliveira@email.com',
        telefone: '(54) 99202-3456',
        mesa: 1,
        status: 'Pendente',
    },
    {
        id: '3',
        nome: 'Mariana',
        sobrenome: 'Costa',
        cpf: '111.222.333-44',
        email: 'mariana.costa@email.com',
        telefone: '(54) 99303-4567',
        mesa: 2,
        status: 'Confirmado',
    }, 
    {
        id: '4',
        nome: 'Pedro',
        sobrenome: 'Santos',
        cpf: '555.666.777-88',
        email: 'pedro.santos@email.com',
        telefone: '(54) 99404-5678',
        mesa: 2,
        status: 'Pendente',
    },
    {
        id: '5',
        nome: 'Julia',
        sobrenome: 'Ferreira',
        cpf: '999.888.777-66',
        email: 'julia.ferreira@email.com',
        telefone: '(54) 99505-6789',
        mesa: 3,
        status: 'Confirmado',
    },
    {
        id: '6',
        nome: 'Rafael',
        sobrenome: 'Mendes',
        cpf: '444.333.222-11',
        email: 'rafael.mendes@email.com',
        telefone: '(54) 99606-7890',
        mesa: 3,
        status: 'Confirmado',
    },
    {
        id: '7',
        nome: 'Beatriz',
        sobrenome: 'Lima',
        cpf: '222.111.000-99',
        email: 'beatriz.lima@email.com',
        telefone: '(54) 99707-8901',
        mesa: 4,
        status: 'Pendente',
    },
    {
        id: '8',
        nome: 'Lucas',
        sobrenome: 'Alves',
        cpf: '777.888.999-00',
        email: 'lucas.alves@email.com',
        telefone: '(54) 99808-9012',
        mesa: 4,
        status: 'Confirmado',
    }
]