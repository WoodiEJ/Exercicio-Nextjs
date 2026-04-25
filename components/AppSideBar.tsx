import { ClipboardCheck, ClipboardCheckIcon, LayoutDashboard, Users } from "lucide-react";
import { SidebarHeader, Sidebar, SidebarContent, SidebarGroup, SidebarFooter, SidebarMenuButton, SidebarMenu } from "./ui/sidebar";

export default function AppSideBar() {
    const navItems = [
        { href: '/', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/convidados', label: 'Convidados', icon: Users },
        { href: '/recepcao', label: 'Recepção', icon: ClipboardCheck },
    ];

    return (
        <Sidebar className="border border-zinc-500">
            <SidebarContent>
                <SidebarHeader>
                    <SidebarGroup>
                        <h1 className="font-bold">Weeding Pass</h1>
                        <p>Painel do evento</p>
                    </SidebarGroup>
                </SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuButton>
                        <LayoutDashboard size={16} />
                        Dashboard
                    </SidebarMenuButton>
                    <SidebarMenuButton>
                        <Users size={16} />
                        Recepção
                    </SidebarMenuButton>
                    <SidebarMenuButton>
                        <ClipboardCheck size={16} />
                        Convidados
                    </SidebarMenuButton>
                </SidebarMenu>
            </SidebarContent>
        </Sidebar>
    )
}