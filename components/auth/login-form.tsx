"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle } from "@/components/ui/icons"
import type { ApiError } from "@/lib/api"

import { loginSchema, type LoginFormData } from "@/lib/validations/schemas"
import { sanitizeData } from "@/lib/sanitization"
import { FormField } from "@/components/forms/form-field"

export function LoginForm() {
  const router = useRouter()
  const { login } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (rawData: LoginFormData) => {
    const data = sanitizeData(rawData)
    setError(null)
    setIsLoading(true)

    try {
      await login(data.email, data.password)
      router.push("/dashboard")
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message || "Invalid credentials. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <FormField
        label="Email"
        error={errors.email?.message}
        required
      >
        <Input id="email" type="email" placeholder="your@email.com" {...register("email")} disabled={isLoading} />
      </FormField>

      <FormField
        label="Password"
        error={errors.password?.message}
        required
      >
        <Input id="password" type="password" placeholder="••••••••" {...register("password")} disabled={isLoading} />
      </FormField>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Sign In
      </Button>
    </form>
  )
}
