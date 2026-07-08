"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FormField } from "@/components/forms/FormField";
import { useAppSelector } from "@/redux/hooks";
import { toast } from "@/lib/toast";
import { useUpdateProfile } from "../hooks/useUpdateProfile";
import { useChangeEmail } from "../hooks/useChangeEmail";
import { useChangePassword } from "../hooks/useChangePassword";
import { useOtpVerify } from "../hooks/useOtpVerify";
import {
  profileSchema,
  emailChangeSchema,
  passwordChangeSchema,
  type ProfileSchema,
  type EmailChangeSchema,
  type PasswordChangeSchema,
} from "../schemas";

export function ProfileForm() {
  const user = useAppSelector((state) => state.auth.user);
  const updateProfile = useUpdateProfile();

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name ?? "",
      phone: user?.phone ?? "",
      address: user?.address ?? "",
    },
  });

  const onSubmit = async (values: ProfileSchema) => {
    if (!user) return;
    await updateProfile.mutateAsync({
      email: user.email,
      name: values.name,
      phone: values.phone,
      address: values.address,
    });
  };

  if (!user) return null;

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          label="Full name"
          htmlFor="profile-name"
          required
          error={errors.name?.message}
        >
          <Input id="profile-name" {...register("name")} />
        </FormField>

        <FormField
          label="Phone"
          htmlFor="profile-phone"
          error={errors.phone?.message}
        >
          <Input id="profile-phone" type="tel" {...register("phone")} />
        </FormField>

        <FormField
          label="Address"
          htmlFor="profile-address"
          error={errors.address?.message}
        >
          <Input id="profile-address" {...register("address")} />
        </FormField>

        <div className="flex justify-end">
          <Button type="submit" disabled={!isDirty || updateProfile.isPending}>
            {updateProfile.isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save changes"
            )}
          </Button>
        </div>
      </form>

      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold">Security</h3>
        <p className="text-muted-foreground text-sm">
          Sensitive changes require an OTP sent to your current email.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <ChangeEmailDialog currentEmail={user.email} />
          <ChangePasswordDialog email={user.email} />
        </div>
      </div>
    </div>
  );
}

function ChangeEmailDialog({ currentEmail }: { currentEmail: string }) {
  const [open, setOpen] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const changeEmail = useChangeEmail();
  const { generate } = useOtpVerify();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailChangeSchema>({
    resolver: zodResolver(emailChangeSchema),
    defaultValues: { newEmail: "", otpCode: "" },
  });

  const handleSendCode = async () => {
    try {
      await generate.mutateAsync({
        purpose: "email_change",
        destination: currentEmail,
      });
      setCodeSent(true);
      toast.success("Verification code sent", {
        description: `Check ${currentEmail} for the 6-digit code.`,
      });
    } catch (error) {
      toast.error((error as Error).message ?? "Failed to send code");
    }
  };

  const onSubmit = async (values: EmailChangeSchema) => {
    await changeEmail.mutateAsync({
      currentEmail,
      newEmail: values.newEmail,
      code: values.otpCode,
    });
    setOpen(false);
    setCodeSent(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Mail className="mr-2 size-4" />
          Change email
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Change email</DialogTitle>
          <DialogDescription>
            A verification code will be sent to {currentEmail}.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            label="New email"
            htmlFor="new-email"
            required
            error={errors.newEmail?.message}
          >
            <Input
              id="new-email"
              type="email"
              autoComplete="email"
              {...register("newEmail")}
            />
          </FormField>

          <div className="space-y-2">
            <Label htmlFor="email-otp">Verification code</Label>
            <div className="flex gap-2">
              <Input
                id="email-otp"
                inputMode="numeric"
                maxLength={6}
                placeholder="123456"
                className="flex-1"
                {...register("otpCode")}
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleSendCode}
                disabled={generate.isPending || codeSent}
              >
                {generate.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : codeSent ? (
                  <ShieldCheck className="size-4" />
                ) : (
                  "Send"
                )}
              </Button>
            </div>
            {errors.otpCode && (
              <p className="text-destructive text-xs">
                {errors.otpCode.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={changeEmail.isPending}
          >
            {changeEmail.isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Updating...
              </>
            ) : (
              "Update email"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ChangePasswordDialog({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const changePassword = useChangePassword();
  const { generate } = useOtpVerify();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordChangeSchema>({
    resolver: zodResolver(passwordChangeSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
      otpCode: "",
    },
  });

  const handleSendCode = async () => {
    try {
      await generate.mutateAsync({
        purpose: "password_change",
        destination: email,
      });
      setCodeSent(true);
      toast.success("Verification code sent", {
        description: `Check ${email} for the 6-digit code.`,
      });
    } catch (error) {
      toast.error((error as Error).message ?? "Failed to send code");
    }
  };

  const onSubmit = async (values: PasswordChangeSchema) => {
    await changePassword.mutateAsync({
      email,
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
      code: values.otpCode,
    });
    setOpen(false);
    setCodeSent(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Lock className="mr-2 size-4" />
          Change password
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Change password</DialogTitle>
          <DialogDescription>
            A verification code will be sent to {email}.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            label="Current password"
            htmlFor="current-password"
            required
            error={errors.currentPassword?.message}
          >
            <Input
              id="current-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              {...register("currentPassword")}
            />
          </FormField>

          <FormField
            label="New password"
            htmlFor="new-password"
            required
            error={errors.newPassword?.message}
            hint="At least 8 characters with a letter and a number"
          >
            <Input
              id="new-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              {...register("newPassword")}
            />
          </FormField>

          <FormField
            label="Confirm new password"
            htmlFor="confirm-new-password"
            required
            error={errors.confirmNewPassword?.message}
          >
            <Input
              id="confirm-new-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              {...register("confirmNewPassword")}
            />
          </FormField>

          <div className="flex items-center gap-2">
            <input
              id="show-password"
              type="checkbox"
              checked={showPassword}
              onChange={(event) => setShowPassword(event.target.checked)}
              className="size-4 rounded border-border"
            />
            <Label htmlFor="show-password" className="text-sm font-normal">
              Show passwords
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password-otp">Verification code</Label>
            <div className="flex gap-2">
              <Input
                id="password-otp"
                inputMode="numeric"
                maxLength={6}
                placeholder="123456"
                className="flex-1"
                {...register("otpCode")}
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleSendCode}
                disabled={generate.isPending || codeSent}
              >
                {generate.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : codeSent ? (
                  <ShieldCheck className="size-4" />
                ) : (
                  "Send"
                )}
              </Button>
            </div>
            {errors.otpCode && (
              <p className="text-destructive text-xs">
                {errors.otpCode.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={changePassword.isPending}
          >
            {changePassword.isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Updating...
              </>
            ) : (
              "Update password"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
