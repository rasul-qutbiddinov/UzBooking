"use client"

import { Calendar, Home, Plus, Settings, MessageSquare } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useTelegram } from "@/components/telegram-provider"

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
  },
  {
    title: "Add Service",
    url: "/add-service",
    icon: Plus,
  },
  {
    title: "Bookings",
    url: "/bookings",
    icon: Calendar,
  },
]

const settingsItems = [
  {
    title: "Telegram Settings",
    url: "/settings/telegram",
    icon: MessageSquare,
  },
  {
    title: "Profile Settings",
    url: "/settings/profile",
    icon: Settings,
  },
]

export function AppSidebar() {
  const { user, webApp } = useTelegram()

  const handleHapticFeedback = () => {
    webApp?.HapticFeedback?.selectionChanged()
  }

  return (
    <Sidebar className="bg-sidebar border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border bg-sidebar">
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            🏢
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-sidebar-foreground">UzReserve</span>
            <span className="text-xs text-sidebar-foreground/70">Admin Panel</span>
          </div>
        </div>
        {user && (
          <div className="px-2 py-1">
            <div className="flex items-center gap-2 text-xs text-sidebar-foreground/70">
              <span>👋</span>
              <span>Welcome, {user.first_name}!</span>
            </div>
          </div>
        )}
      </SidebarHeader>
      <SidebarContent className="bg-sidebar">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/70">Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    onClick={handleHapticFeedback}
                  >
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
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/70">Settings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    onClick={handleHapticFeedback}
                  >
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
      <SidebarFooter className="border-t border-sidebar-border bg-sidebar">
        <div className="p-2">
          <Button
            variant="outline"
            className="w-full justify-start border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            onClick={handleHapticFeedback}
          >
            <Settings className="mr-2 h-4 w-4" />
            Account Settings
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
