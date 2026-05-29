"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import {
  Users,
  Shield,
  Key,
  Activity,
  Settings,
  LayoutDashboard,
  LogOut,
  Bell,
  X,
  Globe,
  Lock,
  History,
  AppWindow,
  ChevronRight,
} from "lucide-react"

interface MobileNavProps {
  open: boolean
  onClose: () => void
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

export function MobileNav({ open, onClose, portal, setPortal, activeTab, setActiveTab }: MobileNavProps) {
  const router = useRouter()

  const handleSignOut = () => {
    router.push("/signin")
    onClose()
  }

  const navItems = portal === "admin" ? adminItems : userItems

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="left" className="w-72 p-0 flex flex-col">
        <SheetHeader className="h-16 px-4 border-b border-border flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <SheetTitle className="font-semibold">IAM System</SheetTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </SheetHeader>

        <div className="px-4 py-4 border-b border-border">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between h-11 px-4 bg-secondary/30">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full",
                    portal === "admin" ? "bg-primary" : "bg-success"
                  )} />
                  <span className="font-semibold">
                    {portal === "admin" ? "Admin Portal" : "User Portal"}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground rotate-90" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64 ml-4">
              <DropdownMenuItem onClick={() => setPortal("admin")} className="py-3 gap-3 cursor-pointer">
                <Shield className="w-5 h-5 text-primary" />
                <div className="flex flex-col">
                  <span className="font-medium">Admin Portal</span>
                  <span className="text-xs text-muted-foreground">Manage users & system</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setPortal("user")} className="py-3 gap-3 cursor-pointer">
                <Users className="w-5 h-5 text-success" />
                <div className="flex flex-col">
                  <span className="font-medium">User Portal</span>
                  <span className="text-xs text-muted-foreground">Personal security & apps</span>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <ScrollArea className="flex-1 py-4">
          <nav className="px-2 space-y-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 h-10",
                  activeTab === item.id &&
                    "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
                )}
                onClick={() => {
                  setActiveTab(item.id)
                  onClose()
                }}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.label}</span>
              </Button>
            ))}
          </nav>
        </ScrollArea>

        <div className="p-4 border-t border-border space-y-2 mt-auto">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 h-10 text-muted-foreground hover:text-foreground"
          >
            <Bell className="w-5 h-5 flex-shrink-0" />
            <span>Notifications</span>
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 h-10 text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={handleSignOut}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span>Sign Out</span>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
