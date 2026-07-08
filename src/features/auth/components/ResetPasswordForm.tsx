"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Eye, EyeOff } from "lucide-react";
import { FormField } from "@/components/forms/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";
import { useResetPassword } from "../hooks/useResetPassword";
import type { ApiError } from "@/types/common";

export function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState(false);

  const resetPassword = useResetPassword();
  const isSubmitting = resetPassword.isPending;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!password.trim()) nextErrors.password = "Password is required.";
    else if (password.length < 8)
      nextErrors.password = "Password must be at least 8 characters.";
    if (password !== confirmPassword)
      nextErrors.confirmPassword = "Passwords do not match.";

    setErrors(nextErrors);
    setApiError("");
    if (Object.keys(nextErrors).length > 0) return;

    try {
      // In a real flow the token comes from the reset URL. For the mock flow
      // any non-empty token is accepted by the backend.
      await resetPassword.mutateAsync({ token: "mock-reset-token", password });
      setSuccess(true);
    } catch (err) {
      const apiErr = err as ApiError;
      setApiError(
        apiErr.message ?? "Failed to reset password. Please try again.",
      );
    }
  };

  return (
    <Card className="border-white/60 bg-white/80 shadow-[0_18px_55px_-30px_rgba(15,23,42,0.55)] backdrop-blur-sm dark:bg-card/80">
      <CardHeader className="space-y-1">
        <CardTitle>Choose a new password</CardTitle>
        <CardDescription>
          Make it strong and unique to keep your account secure.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {success ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="bg-primary/10 text-primary inline-flex size-12 items-center justify-center rounded-full">
              <CheckCircle2 className="size-6" />
            </div>
            <div>
              <p className="font-semibold">Password updated</p>
              <p className="text-muted-foreground mt-1 text-sm">
                You can now sign in with your new password.
              </p>
            </div>
            <Button asChild size="sm">
              <Link href={ROUTES.login}>Sign in</Link>
            </Button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <FormField
              label="New password"
              htmlFor="reset-password"
              required
              error={errors.password}
              hint="At least 8 characters"
            >
              <div className="relative">
                <Input
                  id="reset-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Create a new password"
                  className="pr-10"
                  aria-invalid={Boolean(errors.password)}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword((show) => !show)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </Button>
              </div>
            </FormField>

            <FormField
              label="Confirm password"
              htmlFor="reset-confirm-password"
              required
              error={errors.confirmPassword}
            >
              <Input
                id="reset-confirm-password"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Confirm your new password"
                aria-invalid={Boolean(errors.confirmPassword)}
              />
            </FormField>

            {apiError ? (
              <p className="text-destructive rounded-lg bg-destructive/10 px-3 py-2 text-sm">
                {apiError}
              </p>
            ) : null}

            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Reset password"
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
