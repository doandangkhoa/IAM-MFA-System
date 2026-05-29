"use client"

import { useState } from "react"
import { IAMSidebar } from "@/components/iam/sidebar"
import { IAMHeader } from "@/components/iam/header"
import { MobileNav } from "@/components/iam/mobile-nav"
import { DashboardContent } from "@/components/iam/dashboard-content"
import { UsersContent } from "@/components/iam/users-content"
import { RolesContent } from "@/components/iam/roles-content"
import { PermissionsContent } from "@/components/iam/permissions-content"
import { ActivityContent } from "@/components/iam/activity-content"
import { SettingsContent } from "@/components/iam/settings-content"
import { OAuthClientsContent } from "@/components/iam/oauth-clients-content"
import { UserSecurityContent } from "@/components/iam/user-security-content"
import { UserSessionsContent } from "@/components/iam/user-sessions-content"
import { ConnectedAppsContent } from "@/components/iam/connected-apps-content"

export default function IAMDashboard() {
  const [portal, setPortal] = useState<"admin" | "user">("admin")
  const [activeTab, setActiveTab] = useState("dashboard")
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  // Reset active tab when switching portals to a valid default
  const handlePortalChange = (newPortal: "admin" | "user") => {
    setPortal(newPortal)
    setActiveTab(newPortal === "admin" ? "dashboard" : "user-security")
  }

  const renderContent = () => {
    switch (activeTab) {
      // Admin Tabs
      case "dashboard":
        return <DashboardContent />
      case "users":
        return <UsersContent />
      case "roles":
        return <RolesContent />
      case "permissions":
        return <PermissionsContent />
      case "clients":
        return <OAuthClientsContent />
      case "settings":
        return <SettingsContent />
      
      // User Tabs
      case "user-security":
        return <UserSecurityContent />
      case "user-sessions":
        return <UserSessionsContent />
      case "connected-apps":
        return <ConnectedAppsContent />
      case "activity":
        return <ActivityContent />
        
      default:
        return portal === "admin" ? <DashboardContent /> : <UserSecurityContent />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <IAMSidebar 
        portal={portal} 
        setPortal={handlePortalChange} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      {/* Mobile Navigation */}
      <MobileNav
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        portal={portal}
        setPortal={handlePortalChange}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <IAMHeader onMenuClick={() => setMobileNavOpen(true)} />
        
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}
