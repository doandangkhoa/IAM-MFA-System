"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  Plus, 
  Search, 
  Copy, 
  Eye, 
  EyeOff, 
  MoreHorizontal, 
  Trash2, 
  Pencil,
  ExternalLink,
  ShieldCheck
} from "lucide-react"

const initialClients = [
  {
    id: "hr-portal-01",
    name: "HR Portal",
    type: "Confidential",
    redirectUris: ["https://hr.company.com/callback"],
    createdAt: "2024-01-20",
    status: "Active",
  },
  {
    id: "finance-app-02",
    name: "Finance App",
    type: "Public",
    redirectUris: ["https://finance.company.com/auth"],
    createdAt: "2024-02-15",
    status: "Active",
  },
]

export function OAuthClientsContent() {
  const [clients, setClients] = useState(initialClients)
  const [showSecret, setShowSecret] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">OAuth2 Clients</h1>
          <p className="text-muted-foreground mt-1">
            Register and manage applications that use this IAM system for authentication
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Register Client
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>Register New OAuth2 Client</DialogTitle>
              <DialogDescription>
                Fill in the details to register a new application.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="clientName">Client Name</Label>
                  <Input id="clientName" placeholder="e.g., Marketing Dashboard" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clientType">Client Type</Label>
                  <Select defaultValue="public">
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public (Web/Mobile)</SelectItem>
                      <SelectItem value="confidential">Confidential (Server-side)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="redirectUris">Redirect URIs</Label>
                <div className="space-y-2">
                  <Input placeholder="https://app.example.com/callback" />
                  <Button variant="outline" size="sm" className="w-full border-dashed">
                    <Plus className="mr-2 h-3 w-3" />
                    Add another URI
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Allowed Grant Types</Label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="grant-code" defaultChecked />
                    <Label htmlFor="grant-code" className="text-sm font-normal">Authorization Code</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="grant-creds" />
                    <Label htmlFor="grant-creds" className="text-sm font-normal">Client Credentials</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="grant-implicit" />
                    <Label htmlFor="grant-implicit" className="text-sm font-normal">Implicit</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="grant-refresh" defaultChecked />
                    <Label htmlFor="grant-refresh" className="text-sm font-normal">Refresh Token</Label>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Allowed Scopes</Label>
                <div className="grid grid-cols-3 gap-2">
                  {["openid", "profile", "email", "address", "phone"].map((scope) => (
                    <div key={scope} className="flex items-center space-x-2">
                      <Checkbox id={`scope-${scope}`} defaultChecked={scope === "openid"} />
                      <Label htmlFor={`scope-${scope}`} className="text-sm font-normal font-mono">{scope}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button className="bg-primary hover:bg-primary/90">Save Client</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="rounded-lg">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search clients by name or ID..." 
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {clients.map((client) => (
          <Card key={client.id} className="rounded-lg overflow-hidden border-border/50 hover:border-primary/30 transition-colors">
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{client.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <code className="text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground">{client.id}</code>
                      <Button variant="ghost" size="icon" className="h-4 w-4 text-muted-foreground hover:text-primary">
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={client.type === "Confidential" ? "default" : "secondary"}>
                    {client.type}
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground uppercase tracking-wider">Client Secret</Label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Input 
                        type={showSecret ? "text" : "password"} 
                        value="••••••••••••••••••••••••••••••••" 
                        readOnly 
                        className="h-8 font-mono text-xs"
                      />
                      <button 
                        onClick={() => setShowSecret(!showSecret)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showSecret ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </button>
                    </div>
                    <Button variant="outline" size="sm" className="h-8">
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground uppercase tracking-wider">Redirect URIs</Label>
                  <div className="space-y-1">
                    {client.redirectUris.map((uri) => (
                      <div key={uri} className="flex items-center gap-2 text-sm text-foreground">
                        <ExternalLink className="h-3 w-3 text-muted-foreground" />
                        <span className="truncate">{uri}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground uppercase tracking-wider">Created On</Label>
                  <p className="text-sm">{client.createdAt}</p>
                </div>
              </div>
            </div>
            <div className="bg-muted/30 px-6 py-3 border-t border-border flex justify-between items-center">
              <div className="flex gap-4">
                <Button variant="ghost" size="sm" className="h-8 text-xs gap-2">
                  <Pencil className="h-3 w-3" /> Edit
                </Button>
                <Button variant="ghost" size="sm" className="h-8 text-xs gap-2 text-destructive hover:text-destructive hover:bg-destructive/10">
                  <Trash2 className="h-3 w-3" /> Delete
                </Button>
              </div>
              <Button size="sm" variant="outline" className="h-8 text-xs">View Analytics</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
