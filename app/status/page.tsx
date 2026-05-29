"use client"

import { CheckCircle2, ArrowRight, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState, Suspense } from "react"

function StatusCardContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const type = searchParams.get("type") || "success"
  const [loading, setLoading] = useState(type === "redirecting")

  useEffect(() => {
    if (type === "redirecting") {
      const timer = setTimeout(() => {
        router.push("/")
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [type, router])

  const config = {
    success: {
      icon: <CheckCircle2 className="w-16 h-16 text-success" />,
      title: "Action Successful",
      description: "Your request has been processed successfully. You can now continue using the system.",
      buttonText: "Go to Dashboard",
      action: () => router.push("/")
    },
    "password-changed": {
      icon: <CheckCircle2 className="w-16 h-16 text-success" />,
      title: "Password Changed Successfully",
      description: "Your account has been updated. Please log in with your new credentials.",
      buttonText: "Go to Login",
      action: () => router.push("/signin")
    },
    redirecting: {
      icon: <Loader2 className="w-16 h-16 text-primary animate-spin" />,
      title: "Redirecting...",
      description: "Please wait while we redirect you to the application. This will only take a moment.",
      buttonText: "Click here if not redirected",
      action: () => router.push("/")
    }
  }

  const current = config[type as keyof typeof config] || config.success

  return (
    <Card className="w-full max-w-md shadow-lg border-border/50">
      <CardHeader className="text-center space-y-4 pb-6">
        <div className="mx-auto flex items-center justify-center p-4 rounded-full bg-secondary/30 w-24 h-24">
          {current.icon}
        </div>
        <div className="space-y-2">
          <CardTitle className="text-2xl font-semibold text-foreground">
            {current.title}
          </CardTitle>
          <CardDescription className="text-muted-foreground text-balance">
            {current.description}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="pb-8">
        <Button 
          onClick={current.action}
          className="w-full bg-primary hover:bg-primary/90"
        >
          {current.buttonText}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Suspense fallback={
        <Card className="w-full max-w-md shadow-lg border-border/50">
          <CardContent className="p-12 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-muted-foreground">Loading status...</p>
          </CardContent>
        </Card>
      }>
        <StatusCardContent />
      </Suspense>
    </div>
  )
}
