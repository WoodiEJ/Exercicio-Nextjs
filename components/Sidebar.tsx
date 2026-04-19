'use client'

import Link from 'next/link'
import { ClipboardCheck, LayoutDashboard, Users } from "lucide-react"
import { usePathname } from "next/navigation";

const navItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/convidados', label: 'Convidados', icon: Users },
    { href: '/recepcao', label: 'Recepção', icon: ClipboardCheck },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className='bg-zinc-950 border-r border-zinc-800 flex flex-col p-4 gap-2'>
            <div>
                <h1 className='text-white'>Wedding Pass</h1>
                <p className='text-zinc-500'>Painel do Evento</p>
            </div>

            <nav className='flex flex-col gap-3'>
                {navItems.map(({ href, label, icon: Icon }) => {
                    const isActive = pathname === href;

                    return (
                        <Link
                            href={href}
                            key={href}
                            className={`flex items-center gap-3 ${isActive 
                                ? 'bg-blue-600 text-white'
                                : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                            }`}
                        >
                            <Icon size={25} />
                            {label}
                        </Link>
                    )
                })}
            </nav>
        </aside>
    )
}