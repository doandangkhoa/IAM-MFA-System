"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, Shield, Lock, Eye, Pencil, Trash2, Plus } from "lucide-react"

const permissionGroups = [
  {
    id: "users",
    name: "User Management",
    icon: Shield,
    permissions: [
      { id: "users:read", name: "View Users", description: "View user profiles and lists", enabled: true },
      { id: "users:create", name: "Create Users", description: "Create new user accounts", enabled: true },
      { id: "users:update", name: "Update Users", description: "Modify user information", enabled: true },
      { id: "users:delete", name: "Delete Users", description: "Remove user accounts", enabled: false },
    ],
  },
  {
    id: "roles",
    name: "Role Management",
    icon: Lock,
    permissions: [
      { id: "roles:read", name: "View Roles", description: "View roles and their permissions", enabled: true },
      { id: "roles:create", name: "Create Roles", description: "Create new roles", enabled: false },
      { id: "roles:update", name: "Update Roles", description: "Modify role permissions", enabled: false },
      { id: "roles:delete", name: "Delete Roles", description: "Remove roles from system", enabled: false },
    ],
  },
  {
    id: "reports",
    name: "Reports & Analytics",
    icon: Eye,
    permissions: [
      { id: "reports:view", name: "View Reports", description: "Access analytics dashboard", enabled: true },
      { id: "reports:export", name: "Export Reports", description: "Download report data", enabled: true },
      { id: "reports:schedule", name: "Schedule Reports", description: "Set up automated reports", enabled: false },
    ],
  },
  {
    id: "settings",
    name: "System Settings",
    icon: Pencil,
    permissions: [
      { id: "settings:view", name: "View Settings", description: "View system configuration", enabled: true },
      { id: "settings:modify", name: "Modify Settings", description: "Change system settings", enabled: false },
      { id: "settings:security", name: "Security Settings", description: "Manage security policies", enabled: false },
    ],
  },
  {
    id: "audit",
    name: "Audit & Logs",
    icon: Trash2,
    permissions: [
      { id: "audit:view", name: "View Audit Logs", description: "Access activity history", enabled: true },
      { id: "audit:export", name: "Export Logs", description: "Download audit data", enabled: false },
      { id: "audit:purge", name: "Purge Logs", description: "Delete old log entries", enabled: false },
    ],
  },
]

export function PermissionsContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRole, setSelectedRole] = useState("developer")

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Permissions</h1>
          <p className="text-muted-foreground mt-1">
            Configure fine-grained access controls for each role
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Create Permission
        </Button>
      </div>

      {/* Filters */}
      <Card className="rounded-lg">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search permissions..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="developer">Developer</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Permissions List */}
      <Card className="rounded-lg">
        <CardHeader className="pb-0">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-medium">
              Permission Groups
            </CardTitle>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Role
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <Accordion type="multiple" defaultValue={["users", "roles"]} className="space-y-3">
            {permissionGroups.map((group) => (
              <AccordionItem
                key={group.id}
                value={group.id}
                className="border rounded-lg px-4"
              >
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <group.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">{group.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {group.permissions.filter((p) => p.enabled).length} of{" "}
                        {group.permissions.length} enabled
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-4">
                  <div className="space-y-3 pt-2">
                    {group.permissions.map((permission) => (
                      <div
                        key={permission.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Checkbox
                            id={permission.id}
                            checked={permission.enabled}
                          />
                          <div>
                            <label
                              htmlFor={permission.id}
                              className="text-sm font-medium cursor-pointer"
                            >
                              {permission.name}
                            </label>
                            <p className="text-xs text-muted-foreground">
                              {permission.description}
                            </p>
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className="text-xs font-mono"
                        >
                          {permission.id}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <Button variant="outline">Reset to Default</Button>
        <Button className="bg-primary hover:bg-primary/90">
          Save Changes
        </Button>
      </div>
    </div>
  )
}
