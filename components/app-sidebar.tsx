"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BrainCog,
  Calendar,
  Home,
  Landmark,
  LogOut,
  MapPinHouse,
  Shapes,
  Shield,
  UserStar,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

const items = [
  {
    title: "Home",
    url: "/admin",
    icon: Home,
  },
  {
    title: "Eventos",
    url: "/admin/evento",
    icon: Calendar,
  },
  {
    title: "Salas",
    url: "/admin/salas",
    icon: MapPinHouse,
  },
  {
    title: "Tipo de evento",
    url: "/admin/tipo",
    icon: Shapes,
  },
  {
    title: "Ciclo",
    url: "/admin/ciclo",
    icon: BrainCog,
  },
  {
    title: "Clasificacion",
    url: "/admin/clasificacion",
    icon: Shield,
  },
  {
    title: "Participantes",
    url: "/admin/participantes",
    icon: UserStar,
  },
  {
    title: "Expositores",
    url: "/admin/expositores",
    icon: Landmark,
  },
];

export function AppSidebar() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <Sidebar variant="floating" collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Volver al inicio">
              <Link href="/">
                <ArrowLeft />
                <span>Volver al inicio</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogout}
              tooltip="Cerrar sesión"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <LogOut />
              <span>Cerrar sesión</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
