"use client";

import Link from "next/link";
import { Moon, ShoppingBag, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";

export function SiteHeader() {
  const { theme, setTheme } = useTheme();
  const totalItems = useCartStore((state) => state.totalItems());

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-base font-semibold tracking-normal">
          Flagship Commerce
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <Link href="/">Shop</Link>
          <Link href="/admin">Admin</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button
            aria-label="Toggle theme"
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-4 w-4 dark:hidden" />
            <Moon className="hidden h-4 w-4 dark:block" />
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/cart">
              <ShoppingBag className="h-4 w-4" />
              Cart {totalItems > 0 ? `(${totalItems})` : ""}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
