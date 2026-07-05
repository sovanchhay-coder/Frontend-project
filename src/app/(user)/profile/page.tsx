import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <PageWrapper>
      <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
      <p className="text-muted-foreground mt-2">
        Update your name, phone, and address. Email/password changes require
        OTP.
      </p>
    </PageWrapper>
  );
}
