"use client"

import { useState, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ScanFace, ArrowLeft, Check, X, RefreshCw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type VerificationStatus = "idle" | "scanning" | "success" | "error"

export default function FaceIDVerificationPage() {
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
          return prev + 4
        })
      }, 100)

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
            <ScanFace className="w-6 h-6 text-primary" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-2xl font-semibold text-foreground">
              Face ID Verification
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Position your face within the frame to verify your identity
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Face Scanner UI */}
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-56 h-56">
              {/* Outer ring */}
              <div className={`absolute inset-0 rounded-full border-4 transition-colors duration-300 ${
                status === "idle" ? "border-muted" :
                status === "scanning" ? "border-primary/30" :
                status === "success" ? "border-success" :
                "border-destructive"
              }`} />
              
              {/* Progress ring */}
              {status === "scanning" && (
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 224 224">
                  <circle
                    cx="112"
                    cy="112"
                    r="108"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeDasharray={`${(progress / 100) * 678.58} 678.58`}
                    className="text-primary transition-all duration-100"
                  />
                </svg>
              )}
              
              {/* Inner content */}
              <div className="absolute inset-4 rounded-full bg-muted/50 flex items-center justify-center overflow-hidden">
                {status === "idle" && (
                  <div className="text-center space-y-2">
                    <ScanFace className="w-16 h-16 text-muted-foreground mx-auto" />
                    <p className="text-xs text-muted-foreground">Ready to scan</p>
                  </div>
                )}
                
                {status === "scanning" && (
                  <div className="text-center space-y-2">
                    <div className="relative">
                      <ScanFace className="w-16 h-16 text-primary mx-auto animate-pulse" />
                      {/* Scanning line animation */}
                      <div className="absolute inset-x-0 h-0.5 bg-primary animate-bounce" style={{ top: `${(progress % 100)}%` }} />
                    </div>
                    <p className="text-xs text-primary font-medium">Scanning... {progress}%</p>
                  </div>
                )}
                
                {status === "success" && (
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto">
                      <Check className="w-8 h-8 text-success" />
                    </div>
                    <p className="text-xs text-success font-medium">Verified!</p>
                  </div>
                )}
                
                {status === "error" && (
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                      <X className="w-8 h-8 text-destructive" />
                    </div>
                    <p className="text-xs text-destructive font-medium">Failed</p>
                  </div>
                )}
              </div>
              
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-lg" />
              <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-primary rounded-tr-lg" />
              <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-primary rounded-bl-lg" />
              <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-lg" />
            </div>

            {/* Instructions */}
            <div className="text-center space-y-1">
              {status === "idle" && (
                <p className="text-sm text-muted-foreground">
                  Click the button below to start face verification
                </p>
              )}
              {status === "scanning" && (
                <p className="text-sm text-muted-foreground">
                  Hold still while we verify your face...
                </p>
              )}
              {status === "success" && (
                <p className="text-sm text-success">
                  Face verified successfully! Redirecting...
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-destructive">
                  Verification failed. Please try again.
                </p>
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
                <ScanFace className="mr-2 h-4 w-4" />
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
            Make sure you are in a well-lit area for best results
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
