"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { KeyRound, ArrowLeft, Copy, Check, Download, RefreshCw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

// Mock recovery codes for demo
const MOCK_RECOVERY_CODES = [
  "ABCD-1234-EFGH",
  "IJKL-5678-MNOP",
  "QRST-9012-UVWX",
  "YZAB-3456-CDEF",
  "GHIJ-7890-KLMN",
  "OPQR-1234-STUV",
  "WXYZ-5678-ABCD",
  "EFGH-9012-IJKL",
]

type PageMode = "generate" | "verify"

export default function RecoveryCodeVerificationPage() {
  const router = useRouter()
  const [mode, setMode] = useState<PageMode>("generate")
  const [copiedAll, setCopiedAll] = useState(false)
  const [savedCodes, setSavedCodes] = useState(false)
  const [recoveryInput, setRecoveryInput] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [error, setError] = useState("")

  const handleCopyAll = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(MOCK_RECOVERY_CODES.join("\n"))
      setCopiedAll(true)
      setTimeout(() => setCopiedAll(false), 2000)
    } catch {
      console.log("Clipboard not supported")
    }
  }, [])

  const handleDownload = useCallback(() => {
    const content = `IAM System Recovery Codes\n${"=".repeat(30)}\n\nKeep these codes in a safe place. Each code can only be used once.\n\n${MOCK_RECOVERY_CODES.map((code, i) => `${i + 1}. ${code}`).join("\n")}\n\nGenerated: ${new Date().toLocaleDateString()}`
    
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "iam-recovery-codes.txt"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    setSavedCodes(true)
  }, [])

  const handleContinue = useCallback(() => {
    if (savedCodes || copiedAll) {
      router.push("/")
    }
  }, [savedCodes, copiedAll, router])

  const handleVerify = useCallback(() => {
    if (recoveryInput.trim()) {
      setIsVerifying(true)
      setError("")
      
      // Simulate verification
      setTimeout(() => {
        const normalizedInput = recoveryInput.toUpperCase().replace(/\s/g, "")
        const isValid = MOCK_RECOVERY_CODES.some(
          code => code.replace(/-/g, "") === normalizedInput.replace(/-/g, "")
        )
        
        if (isValid) {
          router.push("/")
        } else {
          setError("Invalid recovery code. Please check and try again.")
          setIsVerifying(false)
        }
      }, 1500)
    }
  }, [recoveryInput, router])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter" && recoveryInput.trim()) {
      handleVerify()
    }
  }, [recoveryInput, handleVerify])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-border/50">
        <CardHeader className="text-center space-y-4 pb-6">
          <div className="mx-auto w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <KeyRound className="w-6 h-6 text-primary" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-2xl font-semibold text-foreground">
              {mode === "generate" ? "Save Recovery Codes" : "Enter Recovery Code"}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {mode === "generate" 
                ? "Save these codes in a safe place. You can use them to access your account if you lose your device."
                : "Enter one of your recovery codes to verify your identity"}
            </CardDescription>
          </div>
          
          {/* Mode Toggle */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <Button
              variant={mode === "generate" ? "default" : "outline"}
              size="sm"
              onClick={() => setMode("generate")}
            >
              Generate Codes
            </Button>
            <Button
              variant={mode === "verify" ? "default" : "outline"}
              size="sm"
              onClick={() => setMode("verify")}
            >
              Use Existing Code
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {mode === "generate" ? (
            <>
              {/* Recovery Codes Grid */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {MOCK_RECOVERY_CODES.map((code, index) => (
                    <div
                      key={index}
                      className="bg-muted rounded-lg px-3 py-2 font-mono text-sm text-center text-foreground"
                    >
                      {code}
                    </div>
                  ))}
                </div>
                
                <p className="text-xs text-muted-foreground text-center">
                  Each code can only be used once
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleCopyAll}
                  className="flex-1"
                >
                  {copiedAll ? (
                    <>
                      <Check className="mr-2 h-4 w-4 text-success" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy All
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleDownload}
                  className="flex-1"
                >
                  {savedCodes ? (
                    <>
                      <Check className="mr-2 h-4 w-4 text-success" />
                      Saved!
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </>
                  )}
                </Button>
              </div>

              {/* Warning */}
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
                <p className="text-xs text-warning-foreground">
                  <strong>Important:</strong> Store these codes securely. Without them, you may lose access to your account if you lose your authentication device.
                </p>
              </div>

              {/* Continue Button */}
              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => router.push("/onboarding")}
                  className="flex-1"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={handleContinue}
                  disabled={!savedCodes && !copiedAll}
                  className="flex-1"
                >
                  Continue
                </Button>
              </div>

              {!savedCodes && !copiedAll && (
                <p className="text-center text-xs text-muted-foreground">
                  Please copy or download your codes before continuing
                </p>
              )}
            </>
          ) : (
            <>
              {/* Recovery Code Input */}
              <div className="space-y-3">
                <Label htmlFor="recovery-code" className="text-sm font-medium text-foreground">
                  Recovery Code
                </Label>
                <Input
                  id="recovery-code"
                  type="text"
                  placeholder="XXXX-XXXX-XXXX"
                  value={recoveryInput}
                  onChange={(e) => {
                    setRecoveryInput(e.target.value.toUpperCase())
                    setError("")
                  }}
                  onKeyDown={handleKeyDown}
                  className="font-mono text-center text-lg tracking-wider"
                  disabled={isVerifying}
                />
                
                {error && (
                  <p className="text-xs text-destructive text-center">{error}</p>
                )}
                
                <p className="text-xs text-muted-foreground text-center">
                  Enter one of your saved recovery codes
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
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
                  disabled={!recoveryInput.trim() || isVerifying}
                  className="flex-1"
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

              <p className="text-center text-xs text-muted-foreground">
                {"Don't have a code?"}{" "}
                <button
                  onClick={() => setMode("generate")}
                  className="text-primary hover:underline font-medium"
                >
                  Generate new codes
                </button>
              </p>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
