"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Users,
  Shield,
  Key,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"

const stats = [
  {
    label: "Total Users",
    value: "2,847",
    change: "+12%",
    icon: Users,
    trend: "up",
  },
  {
    label: "Active Roles",
    value: "24",
    change: "+3",
    icon: Shield,
    trend: "up",
  },
  {
    label: "Permissions",
    value: "156",
    change: "+8",
    icon: Key,
    trend: "up",
  },
  {
    label: "Active Sessions",
    value: "1,234",
    change: "-5%",
    icon: Activity,
    trend: "down",
  },
]

const recentActivity = [
  {
    user: "Sarah Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    action: "Role assigned",
    details: "Assigned 'Developer' role to James Wilson",
    time: "2 min ago",
    type: "success",
  },
  {
    user: "Mike Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike",
    action: "Permission revoked",
    details: "Removed 'delete:users' permission from Guest role",
    time: "15 min ago",
    type: "warning",
  },
  {
    user: "Emily Davis",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily",
    action: "User created",
    details: "Created new user account for alex@company.com",
    time: "1 hour ago",
    type: "success",
  },
  {
    user: "System",
    avatar: "",
    action: "Security alert",
    details: "Unusual login attempt detected from unknown location",
    time: "2 hours ago",
    type: "error",
  },
]

const roleDistribution = [
  { role: "Admin", count: 12, percentage: 15 },
  { role: "Developer", count: 45, percentage: 35 },
  { role: "Manager", count: 28, percentage: 22 },
  { role: "Viewer", count: 36, percentage: 28 },
]

export function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of your identity and access management
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="rounded-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-lg bg-primary/10">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <Badge
                  variant="secondary"
                  className={
                    stat.trend === "up"
                      ? "text-success bg-success/10"
                      : "text-destructive bg-destructive/10"
                  }
                >
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingUp className="h-3 w-3 mr-1 rotate-180" />
                  )}
                  {stat.change}
                </Badge>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 rounded-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg font-medium">Recent Activity</CardTitle>
            <Button variant="ghost" size="sm" className="text-primary">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <Avatar className="h-10 w-10 flex-shrink-0">
                  {activity.avatar ? (
                    <AvatarImage src={activity.avatar} />
                  ) : null}
                  <AvatarFallback className="bg-muted">
                    {activity.user === "System" ? (
                      <AlertTriangle className="h-4 w-4 text-warning" />
                    ) : (
                      activity.user
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                    )}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{activity.user}</span>
                    <Badge
                      variant="secondary"
                      className={
                        activity.type === "success"
                          ? "bg-success/10 text-success"
                          : activity.type === "warning"
                          ? "bg-warning/10 text-warning"
                          : "bg-destructive/10 text-destructive"
                      }
                    >
                      {activity.action}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">
                    {activity.details}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {activity.time}
                  </p>
                </div>
                {activity.type === "success" ? (
                  <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                ) : activity.type === "warning" ? (
                  <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0" />
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Role Distribution */}
        <Card className="rounded-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-medium">Role Distribution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {roleDistribution.map((item) => (
              <div key={item.role} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{item.role}</span>
                  <span className="text-muted-foreground">
                    {item.count} users ({item.percentage}%)
                  </span>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="rounded-lg">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-medium">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Users className="h-5 w-5 text-primary" />
              <span>Add New User</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Create Role</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Key className="h-5 w-5 text-primary" />
              <span>Manage Permissions</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Activity className="h-5 w-5 text-primary" />
              <span>View Audit Log</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
