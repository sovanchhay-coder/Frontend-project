import type { Metadata } from "next";
import { CartPageContent } from "./CartPageContent";

export const metadata: Metadata = { title: "Your Cart" };

export default function CartPage() {
  return <CartPageContent />;
}
