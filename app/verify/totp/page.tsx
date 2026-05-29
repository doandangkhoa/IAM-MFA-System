"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Shield, Smartphone, ArrowLeft, Copy, Check, RefreshCw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"

// Mock secret key for demo
const MOCK_SECRET = "JBSWY3DPEHPK3PXP"

export default function TOTPVerificationPage() {
  const router = useRouter()
  const [otp, setOtp] = useState("")
  const [copied, setCopied] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [error, setError] = useState("")

  const handleCopySecret = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(MOCK_SECRET)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for browsers that don't support clipboard API
      console.log("Clipboard not supported")
    }
  }, [])

  const handleVerify = useCallback(() => {
    if (otp.length === 6) {
      setIsVerifying(true)
      setError("")
      
      // Simulate verification
      setTimeout(() => {
        // For demo, accept any 6-digit code
        if (otp === "123456" || otp.length === 6) {
          router.push("/")
        } else {
          setError("Invalid code. Please try again.")
          setIsVerifying(false)
        }
      }, 1500)
    }
  }, [otp, router])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter" && otp.length === 6) {
      handleVerify()
    }
  }, [otp, handleVerify])

  useEffect(() => {
    if (otp.length === 6) {
      handleVerify()
    }
  }, [otp, handleVerify])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-border/50">
        <CardHeader className="text-center space-y-4 pb-6">
          <div className="mx-auto w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <Smartphone className="w-6 h-6 text-primary" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-2xl font-semibold text-foreground">
              Authenticator App Setup
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Scan the QR code or enter the secret key in your authenticator app
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* QR Code Placeholder */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border">
              {/* Simulated QR Code Pattern */}
              <div className="grid grid-cols-7 gap-1 p-4">
                {Array.from({ length: 49 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-4 h-4 rounded-sm ${
                      Math.random() > 0.5 ? "bg-foreground" : "bg-background"
                    }`}
                  />
                ))}
              </div>
            </div>
            
            <p className="text-xs text-muted-foreground text-center">
              Scan this QR code with Google Authenticator, Authy, or any TOTP app
            </p>
          </div>

          {/* Manual Entry Secret */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Or enter this secret key manually
            </Label>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-muted rounded-lg px-4 py-3 font-mono text-sm tracking-wider text-foreground">
                {MOCK_SECRET}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopySecret}
                className="flex-shrink-0"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-success" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* OTP Input */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-foreground">
              Enter the 6-digit code from your app
            </Label>
            <div className="flex justify-center" onKeyDown={handleKeyDown}>
              <InputOTP
                maxLength={6}
                value={otp}
                onChange={(value) => {
                  setOtp(value)
                  setError("")
                }}
                disabled={isVerifying}
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
            
            <div className="flex items-center space-x-2 pt-2">
              <input 
                type="checkbox" 
                id="trust-device" 
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer" 
              />
              <label htmlFor="trust-device" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                Trust this device for 30 days
              </label>
            </div>
            
            {error && (
              <p className="text-xs text-destructive text-center">{error}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-2">
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => router.push("/onboarding")}
                className="flex-1"
                disabled={isVerifying}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={handleVerify}
                disabled={otp.length !== 6 || isVerifying}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify"
                )}
              </Button>
            </div>
            
            <Button variant="ghost" className="text-xs text-muted-foreground gap-2">
              <Shield className="w-3.5 h-3.5" />
              Use WebAuthn instead (FaceID/TouchID)
            </Button>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            {"Don't have an authenticator app?"}{" "}
            <a 
              href="https://support.google.com/accounts/answer/1066447" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              Download one
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
