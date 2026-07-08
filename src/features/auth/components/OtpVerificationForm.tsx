"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/lib/toast";
import { useOtpVerify } from "../hooks/useOtpVerify";
import { otpCodeSchema, type OtpCodeSchema } from "../schemas";
import type { OtpPurpose } from "../types";

export interface OtpVerificationFormProps {
  purpose: OtpPurpose;
  destination: string;
  onVerified: () => void;
}

/**
 * OTP verification form. Generates a challenge to the supplied destination,
 * then verifies the 6-digit code and calls `onVerified` on success.
 */
export function OtpVerificationForm({
  purpose,
  destination,
  onVerified,
}: OtpVerificationFormProps) {
  const { generate, verify } = useOtpVerify();
  const [generated, setGenerated] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OtpCodeSchema>({
    resolver: zodResolver(otpCodeSchema),
    defaultValues: { code: "" },
  });

  const handleGenerate = async () => {
    try {
      await generate.mutateAsync({ purpose, destination });
      setGenerated(true);
      toast.success("Verification code sent", {
        description: `A 6-digit code has been sent to ${destination}.`,
      });
    } catch (error) {
      toast.error((error as Error).message ?? "Failed to send code");
    }
  };

  const onSubmit = async (values: OtpCodeSchema) => {
    try {
      await verify.mutateAsync({ purpose, code: values.code });
      toast.success("Identity verified");
      onVerified();
    } catch (error) {
      toast.error((error as Error).message ?? "Invalid verification code");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="rounded-lg bg-muted/50 p-4 text-sm">
        <p className="font-medium">Verify your identity</p>
        <p className="text-muted-foreground mt-1">
          We will send a one-time code to{" "}
          <span className="text-foreground font-medium">{destination}</span>.
          In this demo the valid code is <strong>123456</strong>.
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={handleGenerate}
        disabled={generate.isPending || generated}
      >
        {generate.isPending ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Sending...
          </>
        ) : generated ? (
          <>
            <ShieldCheck className="mr-2 size-4" />
            Code sent
          </>
        ) : (
          "Send verification code"
        )}
      </Button>

      <div className="space-y-2">
        <Label htmlFor="otp-code">Verification code</Label>
        <Input
          id="otp-code"
          inputMode="numeric"
          maxLength={6}
          placeholder="123456"
          aria-invalid={Boolean(errors.code)}
          disabled={!generated || verify.isPending}
          {...register("code")}
        />
        {errors.code && (
          <p className="text-destructive text-xs">{errors.code.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={!generated || verify.isPending}
      >
        {verify.isPending ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Verifying...
          </>
        ) : (
          "Verify and confirm"
        )}
      </Button>
    </form>
  );
}
