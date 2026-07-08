"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  ShoppingCart,
  User,
  LogOut,
  Package,
  LayoutDashboard,
  Truck,
  Sun,
  Moon,
  Computer,
} from "lucide-react";
import { useState } from "react";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { toggleTheme } from "@/redux/slices/themeSlice";
import { SearchBox } from "./SearchBox";
import type { RootState } from "@/redux/store";

const navItems = [
  { label: "Home", href: ROUTES.home },
  { label: "Products", href: ROUTES.products },
  { label: "Orders", href: ROUTES.orders },
];

function Logo() {
  return (
    <Link
      href={ROUTES.home}
      className="group inline-flex items-center gap-2.5"
      aria-label="Go to homepage"
    >
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(140deg,oklch(0.55_0.18_250),oklch(0.65_0.16_190))] text-sm font-bold text-white shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
        <Computer className="size-5" strokeWidth={2.5} />
      </span>
      <span className="font-heading hidden text-base font-bold tracking-tight sm:inline-block">
        SVC Store
      </span>
    </Link>
  );
}

function ThemeToggle() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state: RootState) => state.theme.mode);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={() => dispatch(toggleTheme())}
      aria-label={`Switch theme, currently ${mode}`}
      title="Toggle theme"
    >
      <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  );
}

function CartButton({ count }: { count: number }) {
  return (
    <Button
      asChild
      variant="ghost"
      size="icon-sm"
      className="relative"
      aria-label={`Cart with ${count} items`}
    >
      <Link href={ROUTES.cart}>
        <ShoppingCart className="size-4" />
        {count > 0 && (
          <Badge
            variant="default"
            className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center px-1 text-[10px]"
          >
            {count > 99 ? "99+" : count}
          </Badge>
        )}
      </Link>
    </Button>
  );
}

function UserMenu({ user }: { user: NonNullable<RootState["auth"]["user"]> }) {
  const router = useRouter();
  const logout = useLogout();

  const handleLogout = () => {
    logout();
    router.push(ROUTES.home);
  };

  const dashboardRoute =
    user.role === "admin"
      ? ROUTES.adminDashboard
      : user.role === "delivery"
        ? ROUTES.deliveryDashboard
        : null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="gap-2 pl-1.5 pr-2.5"
          aria-label="Open user menu"
        >
          <Avatar className="size-7">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="hidden max-w-[8rem] truncate lg:inline">
            {user.name.split(" ")[0]}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col">
            <span className="font-medium">{user.name}</span>
            <span className="text-muted-foreground text-xs">{user.email}</span>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={ROUTES.profile} className="cursor-pointer">
            <User className="mr-2 size-4" />
            Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href={ROUTES.orders} className="cursor-pointer">
            <Package className="mr-2 size-4" />
            Orders
          </Link>
        </DropdownMenuItem>
        {dashboardRoute && (
          <DropdownMenuItem asChild>
            <Link href={dashboardRoute} className="cursor-pointer">
              {user.role === "admin" ? (
                <LayoutDashboard className="mr-2 size-4" />
              ) : (
                <Truck className="mr-2 size-4" />
              )}
              {user.role === "admin" ? "Admin" : "Delivery"}
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleLogout}
          className="text-destructive focus:text-destructive cursor-pointer"
        >
          <LogOut className="mr-2 size-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const user = useAppSelector((state: RootState) => state.auth.user);
  const isAuthenticated = useAppSelector(
    (state: RootState) => state.auth.isAuthenticated,
  );
  const cartCount = useAppSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  return (
    <header className="bg-background/75 supports-[backdrop-filter]:backdrop-blur-xl sticky top-0 z-40 border-b border-white/40 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.04)] dark:border-white/5">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <SearchBox className="hidden max-w-md flex-1 md:block" />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const isActive =
              item.href === ROUTES.home
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <CartButton count={cartCount} />

          {isAuthenticated && user ? (
            <UserMenu user={user} />
          ) : (
            <div className="hidden items-center gap-2 pl-1 sm:flex">
              <Button asChild variant="ghost" size="sm">
                <Link href={ROUTES.login}>Sign in</Link>
              </Button>
              <Button asChild size="sm">
                <Link href={ROUTES.register}>Get started</Link>
              </Button>
            </div>
          )}

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="lg:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </Button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "border-border/70 overflow-hidden border-t bg-background/95 transition-all duration-300 ease-in-out lg:hidden",
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav
          className="mx-auto grid max-w-7xl gap-1 px-4 py-3 sm:px-6"
          aria-label="Mobile primary"
        >
          <SearchBox mobile className="mb-2 md:hidden" />

          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={cn(
                "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                pathname === item.href
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}

          {!isAuthenticated && (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button asChild variant="outline" size="sm">
                <Link
                  href={ROUTES.login}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign in
                </Link>
              </Button>
              <Button asChild size="sm">
                <Link
                  href={ROUTES.register}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get started
                </Link>
              </Button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
