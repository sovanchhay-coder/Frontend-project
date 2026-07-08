import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";

export const metadata = { title: "Checkout — Address" };

export default function CheckoutAddressPage() {
  redirect(ROUTES.checkout);
}
