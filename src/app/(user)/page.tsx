import type { Metadata } from "next";
import { HomePageContent } from "./HomePageContent";

export const metadata: Metadata = {
  title: "SVC Store — Premium Computers & Tech Gear",
  description:
    "Shop desktops, laptops, PC components, gaming accessories and electronics with local warranty and fast delivery in Cambodia.",
};

export default function HomePage() {
  return <HomePageContent />;
}
