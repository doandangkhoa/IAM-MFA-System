"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Laptop, 
  Smartphone, 
  Globe, 
  MapPin, 
  Clock, 
  LogOut,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle
} from "lucide-react"

const sessions = [
  {
    id: 1,
    device: "MacBook Pro",
    browser: "Chrome",
    os: "macOS",
    ip: "192.168.1.105",
    location: "San Francisco, CA",
    lastActive: "Active now",
    isCurrent: true,
  },
  {
    id: 2,
    device: "iPhone 13",
    browser: "Safari",
    os: "iOS",
    ip: "192.168.1.42",
    location: "San Francisco, CA",
    lastActive: "2 hours ago",
    isCurrent: false,
  },
  {
    id: 3,
    device: "Windows Desktop",
    browser: "Edge",
    os: "Windows 11",
    ip: "203.0.113.42",
    location: "New York, NY",
    lastActive: "Yesterday",
    isCurrent: false,
  },
]

const history = [
  {
    id: 1,
    timestamp: "2024-04-15 14:32:15",
    ip: "192.168.1.105",
    location: "San Francisco, CA",
    device: "MacBook Pro / Chrome",
    status: "success",
  },
  {
    id: 2,
    timestamp: "2024-04-15 12:15:03",
    ip: "203.0.113.42",
    location: "Unknown",
    device: "Unknown Device",
    status: "high-risk",
  },
  {
    id: 3,
    timestamp: "2024-04-14 09:45:22",
    ip: "192.168.1.42",
    location: "San Francisco, CA",
    device: "iPhone 13 / Safari",
    status: "success",
  },
]

export function UserSessionsContent() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Sessions & History</h1>
          <p className="text-muted-foreground mt-1">
            Manage your active sessions and view your login history
          </p>
        </div>
        <Button variant="destructive" size="sm" className="bg-destructive/90 hover:bg-destructive">
          <LogOut className="mr-2 h-4 w-4" />
          Sign out of all other devices
        </Button>
      </div>

      {/* Active Sessions */}
      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle className="text-lg">Active Sessions</CardTitle>
          <CardDescription>Devices that are currently logged into your account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sessions.map((session) => (
              <div 
                key={session.id} 
                className={`p-4 rounded-xl border transition-all ${
                  session.isCurrent ? "border-primary/30 bg-primary/5 ring-1 ring-primary/20" : "bg-secondary/30"
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2 rounded-lg ${session.isCurrent ? "bg-primary/20 text-primary" : "bg-card border shadow-sm text-muted-foreground"}`}>
                    {session.device.includes("iPhone") ? <Smartphone className="w-5 h-5" /> : <Laptop className="w-5 h-5" />}
                  </div>
                  {session.isCurrent ? (
                    <Badge className="bg-primary/20 text-primary hover:bg-primary/20 border-primary/30">Current Session</Badge>
                  ) : (
                    <Button variant="ghost" size="sm" className="h-7 text-xs text-destructive hover:text-destructive hover:bg-destructive/10 px-2">
                      Revoke
                    </Button>
                  )}
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="font-semibold text-sm">{session.device} — {session.browser}</p>
                    <p className="text-xs text-muted-foreground">{session.os}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <Globe className="w-3 h-3" />
                      <span>{session.ip}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{session.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{session.lastActive}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Login History */}
      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle className="text-lg">Login History</CardTitle>
          <CardDescription>A record of recent authentication attempts</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Date/Time</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Device/Browser</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead className="pr-6 text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="pl-6 text-sm font-medium">{item.timestamp}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{item.location}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{item.device}</TableCell>
                  <TableCell className="text-sm font-mono text-muted-foreground">{item.ip}</TableCell>
                  <TableCell className="pr-6 text-right">
                    <Badge 
                      variant="secondary" 
                      className={
                        item.status === "success" 
                          ? "bg-success/10 text-success gap-1" 
                          : "bg-destructive/10 text-destructive gap-1"
                      }
                    >
                      {item.status === "success" ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          Success
                        </>
                      ) : (
                        <>
                          <ShieldAlert className="w-3 h-3" />
                          High-Risk
                        </>
                      )}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
