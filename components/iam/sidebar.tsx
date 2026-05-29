"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Users,
  Shield,
  Key,
  Activity,
  Settings,
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bell,
  Globe,
  Lock,
  History,
  AppWindow,
} from "lucide-react"

interface SidebarProps {
  portal: "admin" | "user"
  setPortal: (portal: "admin" | "user") => void
  activeTab: string
  setActiveTab: (tab: string) => void
}

const adminItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "users", label: "Users", icon: Users },
  { id: "roles", label: "Roles", icon: Shield },
  { id: "permissions", label: "Permissions", icon: Key },
  { id: "clients", label: "OAuth Clients", icon: Globe },
  { id: "settings", label: "Global Settings", icon: Settings },
]

const userItems = [
  { id: "user-security", label: "Security", icon: Lock },
  { id: "user-sessions", label: "Sessions & History", icon: History },
  { id: "connected-apps", label: "Connected Apps", icon: AppWindow },
  { id: "activity", label: "Recent Activity", icon: Activity },
]

export function IAMSidebar({ portal, setPortal, activeTab, setActiveTab }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const router = useRouter()

  const handleSignOut = () => {
    router.push("/signin")
  }

  const navItems = portal === "admin" ? adminItems : userItems

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col bg-card border-r border-border transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo & Portal Switcher */}
      <div className="flex flex-col border-b border-border">
        <div className="flex items-center h-16 px-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            {!collapsed && (
              <span className="font-semibold text-foreground">IAM System</span>
            )}
          </div>
        </div>

        {!collapsed && (
          <div className="px-4 pb-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between h-10 px-3 bg-secondary/30 border-border/50 hover:bg-secondary/50">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      portal === "admin" ? "bg-primary" : "bg-success"
                    )} />
                    <span className="text-sm font-medium">
                      {portal === "admin" ? "Admin Portal" : "User Portal"}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground rotate-90" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 ml-4">
                <DropdownMenuItem onClick={() => setPortal("admin")} className="gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  <span>Admin Portal</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPortal("user")} className="gap-2">
                  <Users className="w-4 h-4 text-success" />
                  <span>User Portal</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-4">
        <nav className="px-2 space-y-1">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-9",
                activeTab === item.id &&
                  "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary",
                collapsed && "justify-center px-2"
              )}
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </Button>
          ))}
        </nav>
      </ScrollArea>

      {/* Bottom actions */}
      <div className="p-4 border-t border-border space-y-2">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 h-10 text-muted-foreground hover:text-foreground",
            collapsed && "justify-center px-2"
          )}
        >
          <Bell className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Notifications</span>}
        </Button>
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 h-10 text-destructive hover:text-destructive hover:bg-destructive/10",
            collapsed && "justify-center px-2"
          )}
          onClick={handleSignOut}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </Button>
      </div>

      {/* Collapse toggle */}
      <div className="p-2 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          className="w-full h-8"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </Button>
      </div>
    </aside>
  )
}
