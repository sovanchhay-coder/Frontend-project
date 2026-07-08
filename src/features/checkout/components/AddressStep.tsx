"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/forms/FormField";
import {
  shippingAddressSchema,
  type ShippingAddressSchema,
} from "../schemas";
import type { ShippingAddress } from "../types";

export interface AddressStepProps {
  value?: ShippingAddress;
  onSubmit: (address: ShippingAddress) => void;
}

/** Shipping address form for the checkout wizard. */
export function AddressStep({ value, onSubmit }: AddressStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingAddressSchema>({
    resolver: zodResolver(shippingAddressSchema),
    defaultValues: {
      fullName: value?.fullName ?? "",
      phone: value?.phone ?? "",
      line1: value?.line1 ?? "",
      line2: value?.line2 ?? "",
      city: value?.city ?? "",
      country: value?.country ?? "Cambodia",
      postalCode: value?.postalCode ?? "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FormField
        label="Full name"
        htmlFor="address-fullName"
        required
        error={errors.fullName?.message}
      >
        <Input id="address-fullName" {...register("fullName")} />
      </FormField>

      <FormField
        label="Phone"
        htmlFor="address-phone"
        required
        error={errors.phone?.message}
      >
        <Input id="address-phone" type="tel" {...register("phone")} />
      </FormField>

      <FormField
        label="Street address"
        htmlFor="address-line1"
        required
        error={errors.line1?.message}
      >
        <Input id="address-line1" {...register("line1")} />
      </FormField>

      <FormField
        label="Apartment, suite, etc. (optional)"
        htmlFor="address-line2"
        error={errors.line2?.message}
      >
        <Input id="address-line2" {...register("line2")} />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="City"
          htmlFor="address-city"
          required
          error={errors.city?.message}
        >
          <Input id="address-city" {...register("city")} />
        </FormField>

        <FormField
          label="Country"
          htmlFor="address-country"
          required
          error={errors.country?.message}
        >
          <Input id="address-country" {...register("country")} />
        </FormField>
      </div>

      <FormField
        label="Postal code (optional)"
        htmlFor="address-postalCode"
        error={errors.postalCode?.message}
      >
        <Input id="address-postalCode" {...register("postalCode")} />
      </FormField>

      <div className="flex justify-end pt-2">
        <Button type="submit">Continue to shipping</Button>
      </div>
    </form>
  );
}
