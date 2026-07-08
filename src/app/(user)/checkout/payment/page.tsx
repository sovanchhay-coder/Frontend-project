import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";

export const metadata = { title: "Checkout — Payment" };

export default function CheckoutPaymentPage() {
  redirect(ROUTES.checkout);
}
