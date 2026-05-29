"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  ShieldCheck, 
  Calendar, 
  ExternalLink, 
  Trash2, 
  CheckCircle2, 
  Info,
  Layers
} from "lucide-react"

const apps = [
  {
    id: 1,
    name: "Accounting App",
    logo: "/placeholder-logo.png",
    fallback: "AC",
    authorizedAt: "2024-03-12",
    scopes: ["Read Profile", "Read Emails", "Access Reports"],
    status: "Active",
  },
  {
    id: 2,
    name: "HR Portal",
    logo: "/placeholder-logo.png",
    fallback: "HR",
    authorizedAt: "2024-01-20",
    scopes: ["Read Profile", "Update Profile"],
    status: "Active",
  },
  {
    id: 3,
    name: "Jira Software",
    logo: "/placeholder-logo.png",
    fallback: "JR",
    authorizedAt: "2023-11-05",
    scopes: ["Read Issues", "Create Comments"],
    status: "Active",
  },
]

export function ConnectedAppsContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Authorized Applications</h1>
        <p className="text-muted-foreground mt-1">
          Review and manage third-party applications that have access to your account
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((app) => (
          <Card key={app.id} className="rounded-xl overflow-hidden border-border/50 hover:border-primary/30 transition-all hover:shadow-md">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <Avatar className="w-12 h-12 rounded-xl border">
                  <AvatarImage src={app.logo} />
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">{app.fallback}</AvatarFallback>
                </Avatar>
                <Badge variant="secondary" className="bg-success/10 text-success gap-1 text-[10px] px-2 py-0">
                  <CheckCircle2 className="w-3 h-3" /> {app.status}
                </Badge>
              </div>
              <div className="pt-3">
                <CardTitle className="text-lg">{app.name}</CardTitle>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Authorized on {app.authorizedAt}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5" />
                  Granted Access
                </div>
                <div className="flex flex-wrap gap-2">
                  {app.scopes.map((scope) => (
                    <Badge key={scope} variant="outline" className="font-normal text-[10px] bg-secondary/50">
                      {scope}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1 h-9 gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" /> Visit App
                </Button>
                <Button variant="ghost" size="sm" className="flex-1 h-9 gap-1.5 text-destructive hover:text-destructive hover:bg-destructive/10">
                  <Trash2 className="w-3.5 h-3.5" /> Revoke
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Info Card */}
      <Card className="rounded-lg bg-secondary/30 border-dashed">
        <CardContent className="p-6 flex items-start gap-4">
          <div className="p-2 rounded-lg bg-card border shadow-sm text-primary">
            <Info className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">Security Tip</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Third-party applications can sometimes request more information than they need. 
              Regularly review your authorized applications and revoke access to any that you no longer use or trust.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
