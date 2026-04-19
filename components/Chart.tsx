'use client'

import { Cell, PieChart, ResponsiveContainer, Tooltip, Pie, Legend } from "recharts";

interface Props {
    confirmados: number;
    pendentes: number;
}

const COLORS = ['#A020F0', '#1B98E0'];

export default function Chart({ confirmados, pendentes }: Props) {
    const data = [
        {name: 'Confirmado', value: confirmados},
        {name: 'Pendente', value: pendentes}
    ]

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        dataKey="value"
                    >
                        {data.map((_, index) => (
                            <Cell key={index} fill={COLORS[index]} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px' }}
                        labelStyle={{ color: '#fff' }}
                    />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}