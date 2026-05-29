"use client"

import { Shield, ArrowRight, Check, Info } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function ConsentPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-border/50">
        <CardHeader className="text-center space-y-6 pb-6">
          <div className="flex items-center justify-center gap-4">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center border-2 border-primary/20 shadow-inner">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground" />
            <Avatar className="w-16 h-16 rounded-2xl border-2 border-border shadow-inner">
              <AvatarImage src="/placeholder-logo.png" />
              <AvatarFallback className="bg-muted text-xl font-bold">HR</AvatarFallback>
            </Avatar>
          </div>
          <div className="space-y-1">
            <CardTitle className="text-2xl font-semibold text-foreground">
              HR Portal Access Request
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              HR Portal is requesting access to your account
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Requested Permissions:</h3>
            
            <div className="space-y-3">
              {/* Required Scopes */}
              <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 border border-border/50">
                <div className="mt-0.5">
                  <Check className="h-4 w-4 text-success" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-medium">Read your profile information</p>
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">Required</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Allows the app to see your name and profile picture.</p>
                </div>
                <Info className="h-4 w-4 text-muted-foreground cursor-help" />
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 border border-border/50">
                <div className="mt-0.5">
                  <Check className="h-4 w-4 text-success" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-medium">View your email address</p>
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">Required</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Allows the app to uniquely identify you.</p>
                </div>
                <Info className="h-4 w-4 text-muted-foreground cursor-help" />
              </div>

              {/* Optional Scopes */}
              <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors border border-transparent hover:border-border/50">
                <div className="mt-1">
                  <Checkbox id="scope-financial" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <label htmlFor="scope-financial" className="text-sm font-medium cursor-pointer">
                      Access your financial reports
                    </label>
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4">Optional</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Allows the app to view and export your monthly statements.</p>
                </div>
                <Info className="h-4 w-4 text-muted-foreground cursor-help" />
              </div>
            </div>
          </div>

          <p className="text-[11px] text-muted-foreground text-center">
            By clicking Allow Access, you agree to HR Portal&apos;s 
            <a href="#" className="text-primary hover:underline mx-1">Terms of Service</a> 
            and 
            <a href="#" className="text-primary hover:underline mx-1">Privacy Policy</a>.
          </p>
        </CardContent>

        <CardFooter className="flex gap-3 pb-8">
          <Button variant="outline" className="flex-1">
            Cancel
          </Button>
          <Button className="flex-1 bg-primary hover:bg-primary/90">
            Allow Access
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

function Badge({ children, variant, className }: { children: React.ReactNode, variant?: any, className?: string }) {
  const variants = {
    default: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border border-border text-muted-foreground",
  }
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${variants[variant as keyof typeof variants] || variants.default} ${className}`}>
      {children}
    </span>
  )
}
