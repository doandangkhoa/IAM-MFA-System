"use client"

import { useState, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Fingerprint, ArrowLeft, Check, X, RefreshCw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type VerificationStatus = "idle" | "scanning" | "success" | "error"

export default function TouchIDVerificationPage() {
  const router = useRouter()
  const [status, setStatus] = useState<VerificationStatus>("idle")
  const [progress, setProgress] = useState(0)

  const startScan = useCallback(() => {
    setStatus("scanning")
    setProgress(0)
  }, [])

  useEffect(() => {
    if (status === "scanning") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            // Simulate success after progress completes
            setTimeout(() => {
              setStatus("success")
              // Redirect after success
              setTimeout(() => router.push("/"), 1500)
            }, 500)
            return 100
          }
          return prev + 5
        })
      }, 80)

      return () => clearInterval(interval)
    }
  }, [status, router])

  const handleRetry = useCallback(() => {
    setStatus("idle")
    setProgress(0)
  }, [])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-border/50">
        <CardHeader className="text-center space-y-4 pb-6">
          <div className="mx-auto w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <Fingerprint className="w-6 h-6 text-primary" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-2xl font-semibold text-foreground">
              Touch ID Verification
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Place your finger on the sensor to verify your identity
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Fingerprint Scanner UI */}
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              {/* Fingerprint button */}
              <button
                onClick={status === "idle" ? startScan : undefined}
                disabled={status !== "idle"}
                className={`relative w-40 h-40 rounded-full transition-all duration-300 ${
                  status === "idle" 
                    ? "bg-muted hover:bg-muted/80 cursor-pointer active:scale-95" 
                    : "bg-muted cursor-default"
                }`}
              >
                {/* Ripple effect during scanning */}
                {status === "scanning" && (
                  <>
                    <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                    <span className="absolute inset-4 rounded-full bg-primary/30 animate-ping animation-delay-150" />
                  </>
                )}
                
                {/* Progress ring */}
                {status === "scanning" && (
                  <svg className="absolute inset-0 -rotate-90" viewBox="0 0 160 160">
                    <circle
                      cx="80"
                      cy="80"
                      r="76"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeDasharray={`${(progress / 100) * 477.52} 477.52`}
                      className="text-primary transition-all duration-100"
                    />
                  </svg>
                )}
                
                {/* Success/Error ring */}
                {(status === "success" || status === "error") && (
                  <div className={`absolute inset-0 rounded-full border-4 ${
                    status === "success" ? "border-success" : "border-destructive"
                  }`} />
                )}
                
                {/* Icon */}
                <div className="relative z-10 flex items-center justify-center h-full">
                  {status === "idle" && (
                    <Fingerprint className="w-20 h-20 text-muted-foreground" />
                  )}
                  
                  {status === "scanning" && (
                    <Fingerprint className="w-20 h-20 text-primary animate-pulse" />
                  )}
                  
                  {status === "success" && (
                    <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center">
                      <Check className="w-10 h-10 text-success" />
                    </div>
                  )}
                  
                  {status === "error" && (
                    <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
                      <X className="w-10 h-10 text-destructive" />
                    </div>
                  )}
                </div>
              </button>
            </div>

            {/* Status text */}
            <div className="text-center space-y-1">
              {status === "idle" && (
                <>
                  <p className="text-sm font-medium text-foreground">
                    Tap to scan fingerprint
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Place your finger on the scanner
                  </p>
                </>
              )}
              {status === "scanning" && (
                <>
                  <p className="text-sm font-medium text-primary">
                    Scanning fingerprint...
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Keep your finger steady - {progress}%
                  </p>
                </>
              )}
              {status === "success" && (
                <>
                  <p className="text-sm font-medium text-success">
                    Fingerprint verified!
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Redirecting to dashboard...
                  </p>
                </>
              )}
              {status === "error" && (
                <>
                  <p className="text-sm font-medium text-destructive">
                    Fingerprint not recognized
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Please try again
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => router.push("/onboarding")}
              className="flex-1"
              disabled={status === "scanning"}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            
            {status === "idle" && (
              <Button onClick={startScan} className="flex-1">
                <Fingerprint className="mr-2 h-4 w-4" />
                Start Scan
              </Button>
            )}
            
            {status === "scanning" && (
              <Button disabled className="flex-1">
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Scanning...
              </Button>
            )}
            
            {status === "error" && (
              <Button onClick={handleRetry} className="flex-1">
                <RefreshCw className="mr-2 h-4 w-4" />
                Try Again
              </Button>
            )}
            
            {status === "success" && (
              <Button disabled className="flex-1">
                <Check className="mr-2 h-4 w-4" />
                Verified
              </Button>
            )}
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Ensure your finger is clean and dry for best results
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
