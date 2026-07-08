import type { Metadata } from "next";
import { ProfilePageContent } from "./ProfilePageContent";

export const metadata: Metadata = { title: "Your Profile" };

export default function ProfilePage() {
  return <ProfilePageContent />;
}
