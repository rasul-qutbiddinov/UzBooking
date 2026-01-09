import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { TelegramProvider } from "@/components/telegram-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "UzReserve - Admin Panel",
  description: "Universal booking and queueing platform for businesses",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  themeColor: "#00330d",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Telegram Web App initialization
              if (window.Telegram && window.Telegram.WebApp) {
                window.Telegram.WebApp.ready();
                window.Telegram.WebApp.expand();
                window.Telegram.WebApp.enableClosingConfirmation();
                
                // Set theme colors
                window.Telegram.WebApp.setHeaderColor('#00330d');
                window.Telegram.WebApp.setBackgroundColor('#ffffff');
              }
            `,
          }}
        />
      </head>
      <body className={`${inter.className} telegram-viewport`}>
        <TelegramProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
            <SidebarProvider>
              <AppSidebar />
              <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-primary text-primary-foreground">
                  <SidebarTrigger className="-ml-1 text-primary-foreground hover:bg-primary-600" />
                  <div className="flex items-center gap-2 text-sm">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground text-primary">
                      🏢
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold">UzReserve Admin</span>
                      <span className="text-xs text-primary-100">Business Management</span>
                    </div>
                  </div>
                </header>
                {children}
              </SidebarInset>
            </SidebarProvider>
            <Toaster />
          </ThemeProvider>
        </TelegramProvider>
      </body>
    </html>
  )
}
