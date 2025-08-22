"use client";
import Link from "next/link";
import {
  ShoppingCartIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { useCartStore } from "@/app/store/cart-store";

const NavBar = () => {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const { items } = useCartStore();
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <nav className="sticky top-0 z-50 bg-[var(--color-background)] text-[var(--color-primary)] border-b border-[var(--color-accent)] shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo or Brand */}
        <Link
          href="/"
          className="text-xl font-bold tracking-wide text-[oklch(var(--primary))] hover:text-[oklch(var(--accent))]"
        >
          NEXURA
        </Link>

        {/* Nav Links (desktop only) */}
        <div className="hidden md:flex space-x-6 font-medium">
          <Link
            href="/"
            className="hover:text-[oklch(var(--accent))] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="hover:text-[oklch(var(--accent))] transition-colors"
          >
            Products
          </Link>
          <Link
            href="/checkout"
            className="hover:text-[oklch(var(--accent))] transition-colors"
          >
            Checkout
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/checkout" className="relative">
            <ShoppingCartIcon className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent)] text-xs text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <Button
            variant="ghost"
            className="md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="md:hidden bg-[var(--color-background)] hover:bg-white transition duration-150 font-bold shadow-md">
          <ul className="flex flex-col p-4 space-y-2">
            <li>
              <Link href="/" className="block hover:text-[var(--color-accent)]">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="block hover:text-[var(--color-accent)]"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/checkout"
                className="block hover:text-[var(--color-accent)]"
              >
                Checkout
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </nav>
  );
};

export default NavBar;
