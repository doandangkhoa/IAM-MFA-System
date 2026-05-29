"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { 
  Shield, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Check, 
  X,
  Smartphone,
  ScanFace,
  Fingerprint,
  KeyRound,
  ArrowRight,
  ArrowLeft
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface PasswordStrength {
  score: number
  label: string
  color: string
}

function getPasswordStrength(password: string): PasswordStrength {
  let score = 0

  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^a-zA-Z0-9]/.test(password)) score++

  if (score <= 1) return { score: 20, label: "Weak", color: "bg-destructive" }
  if (score === 2) return { score: 40, label: "Fair", color: "bg-warning" }
  if (score === 3) return { score: 60, label: "Good", color: "bg-warning" }
  if (score === 4) return { score: 80, label: "Strong", color: "bg-success" }
  return { score: 100, label: "Very Strong", color: "bg-success" }
}

const verificationMethods = [
  {
    id: "totp",
    name: "Authenticator App",
    description: "Use an app like Google Authenticator or Authy",
    icon: Smartphone,
  },
  {
    id: "faceid",
    name: "Face ID",
    description: "Use facial recognition to verify your identity",
    icon: ScanFace,
  },
  {
    id: "touchid",
    name: "Touch ID",
    description: "Use your fingerprint to verify your identity",
    icon: Fingerprint,
  },
  {
    id: "recovery",
    name: "Recovery Code",
    description: "Use a backup recovery code",
    icon: KeyRound,
  },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<"signup" | "verification">("signup")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)

  const passwordStrength = getPasswordStrength(password)
  const passwordsMatch = password === confirmPassword && confirmPassword.length > 0
  const isFormValid = email && password && passwordsMatch && passwordStrength.score >= 40

  const handleCreateAccount = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    if (isFormValid) {
      setCurrentStep("verification")
    }
  }, [isFormValid])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter" && isFormValid) {
      setCurrentStep("verification")
    }
  }, [isFormValid])

  const handleSelectMethod = useCallback((methodId: string) => {
    setSelectedMethod(methodId)
  }, [])

  const handleContinue = useCallback(() => {
    if (selectedMethod) {
      // Navigate to specific verification page based on selected method
      const routes: Record<string, string> = {
        totp: "/verify/totp",
        faceid: "/verify/faceid",
        touchid: "/verify/touchid",
        recovery: "/verify/recovery",
      }
      router.push(routes[selectedMethod] || "/")
    }
  }, [selectedMethod, router])

  const handleBack = useCallback(() => {
    setCurrentStep("signup")
    setSelectedMethod(null)
  }, [])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-border/50">
        <CardHeader className="text-center space-y-4 pb-6">
          <div className="mx-auto w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-2xl font-semibold text-foreground">
              {currentStep === "signup" ? "Create your account" : "Choose verification method"}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {currentStep === "signup" 
                ? "Enter your details to get started with IAM System" 
                : "Select how you want to verify your identity"}
            </CardDescription>
          </div>
          
          {/* Step indicator */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <div className={`h-2 w-16 rounded-full transition-colors ${currentStep === "signup" ? "bg-primary" : "bg-primary/30"}`} />
            <div className={`h-2 w-16 rounded-full transition-colors ${currentStep === "verification" ? "bg-primary" : "bg-muted"}`} />
          </div>
        </CardHeader>

        <CardContent>
          {currentStep === "signup" ? (
            <form onSubmit={handleCreateAccount} onKeyDown={handleKeyDown} className="space-y-5">
              {/* Email Input */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {password.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Password strength</span>
                      <span className={`font-medium ${
                        passwordStrength.label === "Weak" ? "text-destructive" :
                        passwordStrength.label === "Fair" || passwordStrength.label === "Good" ? "text-warning" :
                        "text-success"
                      }`}>
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 rounded-full ${passwordStrength.color}`}
                        style={{ width: `${passwordStrength.score}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-10 pr-10"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Password Match Indicator */}
                {confirmPassword.length > 0 && (
                  <div className="flex items-center gap-1.5 text-xs">
                    {passwordsMatch ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-success" />
                        <span className="text-success">Passwords match</span>
                      </>
                    ) : (
                      <>
                        <X className="h-3.5 w-3.5 text-destructive" />
                        <span className="text-destructive">Passwords do not match</span>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Create Account Button */}
              <Button
                type="submit"
                className="w-full mt-2 bg-primary hover:bg-primary/90"
              >
                Create Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Already have an account?{" "}
                <button 
                  type="button"
                  onClick={() => router.push("/signin")}
                  className="text-primary hover:underline font-medium"
                >
                  Sign in
                </button>
              </p>
            </form>
          ) : (
            <div className="space-y-5">
              {/* Verification Methods */}
              <div className="space-y-3">
                {verificationMethods.map((method) => {
                  const Icon = method.icon
                  const isSelected = selectedMethod === method.id
                  
                  return (
                    <button
                      key={method.id}
                      onClick={() => handleSelectMethod(method.id)}
                      className={`w-full p-4 rounded-lg border-2 transition-all text-left flex items-center gap-4 ${
                        isSelected 
                          ? "border-primary bg-primary/5" 
                          : "border-border hover:border-primary/50 hover:bg-muted/50"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium text-sm ${isSelected ? "text-primary" : "text-foreground"}`}>
                          {method.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {method.description}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-primary-foreground" />
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={handleContinue}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
