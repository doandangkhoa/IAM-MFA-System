"use client"

import { useState } from "react"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Fingerprint, ScanFace, Smartphone, KeyRound, AlertCircle } from "lucide-react"

interface StepUpAuthProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
  actionName?: string
}

export function StepUpAuth({ open, onOpenChange, onSuccess, actionName = "this action" }: StepUpAuthProps) {
  const [method, setMethod] = useState<"biometric" | "totp">("biometric")
  const [isVerifying, setIsVerifying] = useState(false)

  const handleVerify = () => {
    setIsVerifying(true)
    // Simulate verification
    setTimeout(() => {
      setIsVerifying(false)
      onSuccess()
      onOpenChange(false)
    }, 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="w-6 h-6 text-warning" />
          </div>
          <DialogTitle className="text-xl">Verify it&apos;s you</DialogTitle>
          <DialogDescription>
            {`This action (${actionName}) requires additional verification to ensure your security.`}
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 flex flex-col items-center justify-center space-y-6">
          {method === "biometric" ? (
            <>
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping scale-150 opacity-20" />
                <div className="relative w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center border-2 border-primary/30">
                  <Fingerprint className="w-12 h-12 text-primary" />
                </div>
              </div>
              <div className="text-center space-y-1">
                <p className="font-medium">Using Biometric Auth</p>
                <p className="text-sm text-muted-foreground">Touch the sensor or use Face ID</p>
              </div>
            </>
          ) : (
            <div className="w-full space-y-4">
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="w-10 h-12 border-2 border-border rounded-lg flex items-center justify-center text-lg font-bold">
                    {/* Placeholder for OTP input */}
                  </div>
                ))}
              </div>
              <p className="text-center text-sm text-muted-foreground">
                Enter the 6-digit code from your authenticator app
              </p>
            </div>
          )}

          <Button 
            variant="link" 
            className="text-xs text-primary"
            onClick={() => setMethod(method === "biometric" ? "totp" : "biometric")}
          >
            {method === "biometric" ? "Use TOTP code instead" : "Use biometrics instead"}
          </Button>
        </div>

        <DialogFooter className="sm:justify-center gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancel
          </Button>
          <Button 
            className="flex-1 bg-primary hover:bg-primary/90" 
            onClick={handleVerify}
            disabled={isVerifying}
          >
            {isVerifying ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Verifying...
              </span>
            ) : (
              "Verify Identity"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
