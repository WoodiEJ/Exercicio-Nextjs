'use client'

import { ClipboardCheck, LayoutDashboard, Users } from "lucide-react";
import { SidebarHeader, Sidebar, SidebarContent, SidebarGroup, SidebarFooter, SidebarMenuButton, SidebarMenu, SidebarMenuItem } from "./ui/sidebar";
import { useRouter } from "next/navigation";

export default function AppSideBar() {
    const navItems = [
        { href: '/', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/convidados', label: 'Convidados', icon: Users },
        { href: '/recepcao', label: 'Recepção', icon: ClipboardCheck },
    ];

    const router = useRouter()

    return (
        <Sidebar>
            <SidebarHeader className="p-4 border-b border-border">
                <h1 className="font-bold text-lg">Wedding Pass</h1>
                <p className="text-sm text-muted-foreground">Painel do evento</p>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarMenu>
                        {navItems.map((item) => (
                            <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton onClick={() => router.push(item.href)}>
                                    <item.icon size={16} />
                                    {item.label}
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}