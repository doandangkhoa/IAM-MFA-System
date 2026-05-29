"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { 
  Smartphone, 
  Fingerprint, 
  ScanFace, 
  KeyRound, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Pencil,
  Download,
  Printer,
  RefreshCw,
  AlertTriangle
} from "lucide-react"

export function UserSecurityContent() {
  const [mfaEnabled, setMfaEnabled] = useState(true)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Security Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account security, MFA methods, and recovery options
        </p>
      </div>

      {/* Two-Factor Authentication Status */}
      <Card className="rounded-lg border-primary/20 bg-primary/5">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/20 text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Two-Factor Authentication (2FA)</h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  Add an extra layer of security to your account by requiring more than just a password to log in.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-card px-4 py-2 rounded-lg border shadow-sm self-start sm:self-center">
              <span className={`text-sm font-medium ${mfaEnabled ? "text-success" : "text-muted-foreground"}`}>
                {mfaEnabled ? "Currently Enabled" : "Disabled"}
              </span>
              <Switch checked={mfaEnabled} onCheckedChange={setMfaEnabled} />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Configured Methods */}
        <Card className="rounded-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Configured Methods</CardTitle>
              <CardDescription>Authentication methods used to verify your identity</CardDescription>
            </div>
            <Button size="sm" variant="outline" className="h-8 gap-1.5">
              <Plus className="w-3.5 h-3.5" /> Add New
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-lg border bg-secondary/30">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-card border shadow-sm text-primary">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Authenticator App</p>
                    <p className="text-xs text-muted-foreground">Google Authenticator, Authy</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border bg-secondary/30">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-card border shadow-sm text-primary">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">YubiKey Security Key</p>
                    <p className="text-xs text-muted-foreground">Hardware security key</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recovery Codes */}
        <Card className="rounded-lg">
          <CardHeader>
            <CardTitle className="text-lg">Recovery Codes</CardTitle>
            <CardDescription>Use these if you lose access to your authentication methods</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-lg bg-muted/50 border border-dashed flex flex-col items-center">
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 font-mono text-sm mb-6">
                <span className="text-foreground">A1B2-C3D4</span>
                <span className="text-foreground">E5F6-G7H8</span>
                <span className="text-foreground">I9J0-K1L2</span>
                <span className="text-foreground">M3N4-O5P6</span>
                <span className="text-foreground">Q7R8-S9T0</span>
                <span className="text-foreground">U1V2-W3X4</span>
                <span className="text-foreground">Y5Z6-A7B8</span>
                <span className="text-foreground">C9D0-E1F2</span>
                <span className="text-foreground">G3H4-I5J6</span>
                <span className="text-foreground">K7L8-M9N0</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2 w-full">
                <Button variant="outline" size="sm" className="gap-1.5 flex-1">
                  <Download className="w-3.5 h-3.5" /> Download
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 flex-1">
                  <Printer className="w-3.5 h-3.5" /> Print
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 flex-1">
                  <RefreshCw className="w-3.5 h-3.5" /> Regenerate
                </Button>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-warning/10 border border-warning/20">
              <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
              <p className="text-xs text-warning-foreground leading-relaxed">
                Keep these codes in a safe place. If you lose your phone and don&apos;t have recovery codes, you may be permanently locked out of your account.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
