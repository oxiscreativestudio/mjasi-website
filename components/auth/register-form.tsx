"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useAuth } from "@/contexts/auth-context"
import { useResendVerificationEmail } from "@/hooks/use-api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle, CheckCircle, Mail } from "@/components/ui/icons"
import type { ApiError } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { FormField } from "@/components/forms/form-field"

import { registerSchema, type RegisterFormData } from "@/lib/validations/schemas"
import { sanitizeData } from "@/lib/sanitization"
import { PasswordStrength } from "@/components/auth/password-strength"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function RegisterForm() {
  const router = useRouter()
  const { register: registerUser } = useAuth()
  const { trigger: resendEmail, isMutating: isResending } = useResendVerificationEmail()
  const { toast } = useToast()

  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [timeLeft, setTimeLeft] = useState(50)
  const [canResend, setCanResend] = useState(false)
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.input<typeof registerSchema>, unknown, RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "author",
    },
    mode: "onChange", // Enable real-time validation
  })

  const password = watch("password")

  // Watch the role to update the active tab value if needed, though we primarily drive it from Tabs
  const currentRole = watch("role")

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isSuccess && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setCanResend(true)
    }

    return () => clearInterval(interval)
  }, [isSuccess, timeLeft])

  const onSubmit = async (rawData: RegisterFormData) => {
    const data = sanitizeData(rawData)
    setError(null)
    setFieldErrors({})
    setIsLoading(true)

    try {
      await registerUser(data.name, data.email, data.password, data.confirmPassword, data.role)
      setRegisteredEmail(data.email)
      setIsSuccess(true)
    } catch (err) {
      const apiError = err as ApiError
      if (apiError.errors) {
        setFieldErrors(apiError.errors)
      } else {
        setError(apiError.message || "Registration failed. Please try again.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleResend = async () => {
    if (!registeredEmail) return

    try {
      await resendEmail(registeredEmail)
      setCanResend(false)
      setTimeLeft(50)
      toast({
        title: "Email Sent",
        description: "A new verification link has been sent to your email.",
      })
    } catch (err: unknown) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to resend verification email.",
        variant: "destructive",
      })
    }
  }

  const handleContinue = () => {
    router.push("/dashboard")
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center space-y-6 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">Registration Successful!</h2>
          <p className="text-gray-500">
            We&apos;ve sent a verification link to your email address.
            Please check your inbox and click the link to verify your account.
          </p>
        </div>

        <div className="w-full max-w-sm space-y-4 pt-4">
          <Button
            variant="outline"
            className="w-full"
            onClick={handleResend}
            disabled={!canResend || isResending}
          >
            {isResending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Mail className="mr-2 h-4 w-4" />
            )}
            {canResend
              ? "Resend Verification Link"
              : `Resend in ${timeLeft}s`
            }
          </Button>

          <Button
            className="w-full"
            onClick={handleContinue}
          >
            Continue to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Tabs
        defaultValue="author"
        value={currentRole}
        onValueChange={(value) => setValue("role", value as "author" | "reviewer")}
        className="w-full"
      >
        <TabsList className="flex gap-4 mb-3 border-b-2 border-gray-200 rounded-none">
          <TabsTrigger value="author">Author</TabsTrigger>
        </TabsList>
      </Tabs>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <FormField
          label="Full Name"
          error={errors.name?.message || fieldErrors.name?.[0]}
          required
        >
          <Input id="name" type="text" placeholder="John Doe" {...register("name")} disabled={isLoading} />
        </FormField>

        <FormField
          label="Email"
          error={errors.email?.message || fieldErrors.email?.[0]}
          required
        >
          <Input id="email" type="email" placeholder="your@email.com" {...register("email")} disabled={isLoading} />
        </FormField>

        <FormField
          label="Password"
          error={errors.password?.message || fieldErrors.password?.[0]}
          required
        >
          <Input id="password" type="password" placeholder="••••••••" {...register("password")} disabled={isLoading} />
          {password && <PasswordStrength password={password} className="mt-2" />}
        </FormField>

        <FormField
          label="Confirm Password"
          error={errors.confirmPassword?.message || fieldErrors.confirmPassword?.[0]}
          required
        >
          <Input
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            {...register("confirmPassword")}
            disabled={isLoading}
          />
        </FormField>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Create {currentRole === "author" ? "Author" : "Reviewer"} Account
        </Button>
      </form>
    </div>
  )
}
