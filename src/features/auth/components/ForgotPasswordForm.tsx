"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, ArrowLeft } from "lucide-react";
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
import { useForgotPassword } from "../hooks/useForgotPassword";
import type { ApiError } from "@/types/common";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState(false);

  const forgotPassword = useForgotPassword();
  const isSubmitting = forgotPassword.isPending;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setApiError("");

    try {
      await forgotPassword.mutateAsync({ email });
      setSuccess(true);
    } catch (err) {
      const apiErr = err as ApiError;
      setApiError(
        apiErr.message ?? "Failed to send reset instructions. Please try again.",
      );
    }
  };

  return (
    <Card className="border-white/60 bg-white/80 shadow-[0_18px_55px_-30px_rgba(15,23,42,0.55)] backdrop-blur-sm dark:bg-card/80">
      <CardHeader className="space-y-1">
        <CardTitle>Reset your password</CardTitle>
        <CardDescription>
          Enter your email and we&apos;ll send you instructions to get back in.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {success ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="bg-primary/10 text-primary inline-flex size-12 items-center justify-center rounded-full">
              <CheckCircle2 className="size-6" />
            </div>
            <div>
              <p className="font-semibold">Check your inbox</p>
              <p className="text-muted-foreground mt-1 text-sm">
                We sent a reset link to {email}
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href={ROUTES.login}>
                <ArrowLeft className="mr-2 size-4" />
                Back to sign in
              </Link>
            </Button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <FormField
              label="Email"
              htmlFor="forgot-email"
              required
              error={error}
            >
              <Input
                id="forgot-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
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
                  Sending...
                </>
              ) : (
                "Send reset link"
              )}
            </Button>

            <Button asChild variant="ghost" className="w-full" size="sm">
              <Link href={ROUTES.login}>
                <ArrowLeft className="mr-2 size-4" />
                Back to sign in
              </Link>
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
