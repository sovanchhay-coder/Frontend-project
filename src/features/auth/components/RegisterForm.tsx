"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { FormField } from "@/components/forms/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";
import { useRegister } from "../hooks/useRegister";
import { registerSchema, type RegisterSchema } from "../schemas";

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      agreed: false,
    },
  });

  const onSubmit = async (values: RegisterSchema) => {
    await registerMutation.mutateAsync({
      name: values.name,
      email: values.email,
      phone: values.phone ?? "",
      password: values.password,
    });
    router.replace(ROUTES.home);
  };

  return (
    <Card className="border-white/60 bg-white/80 shadow-[0_18px_55px_-30px_rgba(15,23,42,0.55)] backdrop-blur-sm dark:bg-card/80">
      <CardHeader className="space-y-1">
        <CardTitle>Create your account</CardTitle>
        <CardDescription>
          Join SVC Store for faster checkout, order tracking, and exclusive
          deals.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-4"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <FormField
            label="Full name"
            htmlFor="register-name"
            required
            error={errors.name?.message}
          >
            <Input
              id="register-name"
              type="text"
              autoComplete="name"
              placeholder="John Doe"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
          </FormField>

          <FormField
            label="Email"
            htmlFor="register-email"
            required
            error={errors.email?.message}
          >
            <Input
              id="register-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
          </FormField>

          <FormField
            label="Phone"
            htmlFor="register-phone"
            error={errors.phone?.message}
          >
            <Input
              id="register-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+855 12 345 678"
              aria-invalid={Boolean(errors.phone)}
              {...register("phone")}
            />
          </FormField>

          <FormField
            label="Password"
            htmlFor="register-password"
            required
            error={errors.password?.message}
            hint="At least 8 characters with a letter and a number"
          >
            <div className="relative">
              <Input
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Create a strong password"
                className="pr-10"
                aria-invalid={Boolean(errors.password)}
                {...register("password")}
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
            htmlFor="register-confirm-password"
            required
            error={errors.confirmPassword?.message}
          >
            <Input
              id="register-confirm-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              aria-invalid={Boolean(errors.confirmPassword)}
              {...register("confirmPassword")}
            />
          </FormField>

          <div className="flex items-start gap-2.5">
            <Controller
              name="agreed"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="register-terms"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  aria-invalid={Boolean(errors.agreed)}
                />
              )}
            />
            <label
              htmlFor="register-terms"
              className="text-muted-foreground -mt-0.5 text-sm leading-5"
            >
              I agree to the{" "}
              <Link
                href="#"
                className="text-primary hover:text-primary/80 font-medium"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="#"
                className="text-primary hover:text-primary/80 font-medium"
              >
                Privacy Policy
              </Link>
            </label>
          </div>
          {errors.agreed && (
            <p className="text-destructive -mt-2 text-xs">
              {errors.agreed.message}
            </p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={registerMutation.isPending}
          >
            {registerMutation.isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Creating account...
              </>
            ) : (
              "Create account"
            )}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center border-t bg-muted/30 px-6 py-4">
        <p className="text-muted-foreground text-sm">
          Already have an account?{" "}
          <Link
            href={ROUTES.login}
            className="text-primary hover:text-primary/80 font-semibold transition-colors"
          >
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
