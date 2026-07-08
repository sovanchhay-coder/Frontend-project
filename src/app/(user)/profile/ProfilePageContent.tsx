"use client";

import { User, Mail, Phone, MapPin } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAppSelector } from "@/redux/hooks";
import { ProfileForm } from "@/features/auth/components/ProfileForm";

export function ProfilePageContent() {
  const user = useAppSelector((state) => state.auth.user);

  const initials = user
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  return (
    <PageWrapper className="py-8">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Your Profile</h1>
        <p className="text-muted-foreground">
          Manage your account details and preferences.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
        <Card>
          <CardContent className="flex flex-col items-center p-8 text-center">
            <Avatar className="size-24">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <h2 className="mt-4 text-xl font-bold">
              {user?.name ?? "Guest"}
            </h2>
            <p className="text-muted-foreground text-sm">
              {user?.email ?? "Not signed in"}
            </p>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="text-primary size-5" />
                Personal information
              </CardTitle>
            </CardHeader>
            <CardContent>
              {user ? (
                <ProfileForm />
              ) : (
                <p className="text-muted-foreground text-sm">
                  Please sign in to manage your profile.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Mail className="text-primary size-5" />
                Contact details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wide">
                    Email
                  </p>
                  <p className="font-medium flex items-center gap-2">
                    <Mail className="text-muted-foreground size-4" />
                    {user?.email ?? "—"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wide">
                    Phone
                  </p>
                  <p className="font-medium flex items-center gap-2">
                    <Phone className="text-muted-foreground size-4" />
                    {user?.phone ?? "—"}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-muted-foreground text-xs uppercase tracking-wide">
                    Address
                  </p>
                  <p className="font-medium flex items-center gap-2">
                    <MapPin className="text-muted-foreground size-4" />
                    {user?.address ?? "—"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
}
