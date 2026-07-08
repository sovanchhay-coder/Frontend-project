import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";

export const metadata = { title: "Checkout — Shipping" };

export default function CheckoutShippingPage() {
  redirect(ROUTES.checkout);
}
