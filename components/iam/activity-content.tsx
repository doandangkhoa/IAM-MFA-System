"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Search,
  Download,
  Filter,
  LogIn,
  LogOut,
  UserPlus,
  Shield,
  Key,
  AlertTriangle,
  Settings,
  Calendar,
} from "lucide-react"

const activityLogs = [
  {
    id: 1,
    user: "Sarah Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    action: "login",
    description: "Signed in from Chrome on macOS",
    ip: "192.168.1.105",
    location: "San Francisco, CA",
    timestamp: "2024-04-15 14:32:15",
    status: "success",
  },
  {
    id: 2,
    user: "Mike Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike",
    action: "role_change",
    description: "Changed role from Viewer to Developer",
    ip: "192.168.1.42",
    location: "New York, NY",
    timestamp: "2024-04-15 14:28:03",
    status: "success",
  },
  {
    id: 3,
    user: "System",
    avatar: "",
    action: "security_alert",
    description: "Failed login attempt detected (5 attempts)",
    ip: "203.0.113.42",
    location: "Unknown",
    timestamp: "2024-04-15 14:15:22",
    status: "warning",
  },
  {
    id: 4,
    user: "Emily Davis",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily",
    action: "user_created",
    description: "Created new user: alex.thompson@company.com",
    ip: "192.168.1.88",
    location: "Los Angeles, CA",
    timestamp: "2024-04-15 13:45:10",
    status: "success",
  },
  {
    id: 5,
    user: "John Admin",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
    action: "permission_change",
    description: "Removed delete:users permission from Guest role",
    ip: "192.168.1.1",
    location: "Chicago, IL",
    timestamp: "2024-04-15 12:30:45",
    status: "success",
  },
  {
    id: 6,
    user: "James Wilson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
    action: "logout",
    description: "Signed out",
    ip: "192.168.1.56",
    location: "Seattle, WA",
    timestamp: "2024-04-15 11:22:18",
    status: "success",
  },
  {
    id: 7,
    user: "System",
    avatar: "",
    action: "settings_change",
    description: "Password policy updated: minimum 12 characters",
    ip: "192.168.1.1",
    location: "Server",
    timestamp: "2024-04-15 10:00:00",
    status: "success",
  },
]

const actionIcons: Record<string, typeof LogIn> = {
  login: LogIn,
  logout: LogOut,
  user_created: UserPlus,
  role_change: Shield,
  permission_change: Key,
  security_alert: AlertTriangle,
  settings_change: Settings,
}

const actionLabels: Record<string, string> = {
  login: "Login",
  logout: "Logout",
  user_created: "User Created",
  role_change: "Role Change",
  permission_change: "Permission Change",
  security_alert: "Security Alert",
  settings_change: "Settings Change",
}

export function ActivityContent() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredLogs = activityLogs.filter(
    (log) =>
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Activity Log</h1>
          <p className="text-muted-foreground mt-1">
            Monitor all user actions and system events
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Log
        </Button>
      </div>

      {/* Filters */}
      <Card className="rounded-lg">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search activity..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Select>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="All Actions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Actions</SelectItem>
                  <SelectItem value="login">Login</SelectItem>
                  <SelectItem value="logout">Logout</SelectItem>
                  <SelectItem value="user_created">User Created</SelectItem>
                  <SelectItem value="role_change">Role Change</SelectItem>
                  <SelectItem value="permission_change">Permission Change</SelectItem>
                  <SelectItem value="security_alert">Security Alert</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Calendar className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Table */}
      <Card className="rounded-lg">
        <CardHeader className="pb-0">
          <CardTitle className="text-lg font-medium">
            Recent Activity ({filteredLogs.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead className="hidden md:table-cell">IP Address</TableHead>
                  <TableHead className="hidden lg:table-cell">Location</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => {
                  const ActionIcon = actionIcons[log.action] || AlertTriangle
                  return (
                    <TableRow key={log.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            {log.avatar ? (
                              <AvatarImage src={log.avatar} />
                            ) : null}
                            <AvatarFallback className="bg-muted text-xs">
                              {log.user === "System" ? (
                                <Settings className="h-4 w-4" />
                              ) : (
                                log.user
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")
                              )}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-sm">{log.user}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div
                            className={`p-1.5 rounded ${
                              log.status === "success"
                                ? "bg-success/10"
                                : log.status === "warning"
                                ? "bg-warning/10"
                                : "bg-destructive/10"
                            }`}
                          >
                            <ActionIcon
                              className={`h-3.5 w-3.5 ${
                                log.status === "success"
                                  ? "text-success"
                                  : log.status === "warning"
                                  ? "text-warning"
                                  : "text-destructive"
                              }`}
                            />
                          </div>
                          <div>
                            <p className="text-sm font-medium">
                              {actionLabels[log.action]}
                            </p>
                            <p className="text-xs text-muted-foreground max-w-[200px] truncate">
                              {log.description}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground font-mono">
                        {log.ip}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                        {log.location}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                        {log.timestamp}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={
                            log.status === "success"
                              ? "bg-success/10 text-success"
                              : log.status === "warning"
                              ? "bg-warning/10 text-warning"
                              : "bg-destructive/10 text-destructive"
                          }
                        >
                          {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing 1-7 of 1,247 entries
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
